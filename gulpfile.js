const fs = require('fs');
const path = require('path');
const glob = require('glob');
const gulp = require('gulp');
const jsoncombine = require('gulp-jsoncombine');
const elasticlunr = require('elasticlunr');
const shelljs = require('shelljs');
const ts = require('typescript');
const config = require('./config.json');

const sampleOrder = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/common/sampleorder.json')));
const ej2Version = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'))).version;
const stackTemplate = path.join(__dirname, 'src/common/stack-template/index.html');
const stackCdn = 'https://cdn.syncfusion.com/ej2/' + ej2Version + '/';

function generateSearchIndex(sampleArray) {
    elasticlunr.clearStopWords();
    const instance = elasticlunr(function () {
        this.addField('component');
        this.addField('name');
        this.setRef('uid');
    });
    sampleArray.forEach(function (sampleCollection) {
        sampleCollection.samples.forEach(function (sample) {
            sample.component = sampleCollection.name;
            sample.dir = sampleCollection.directory;
            sample.parentId = sampleCollection.uid;
            sample.hideOnDevice = sampleCollection.hideOnDevice ? sampleCollection.hideOnDevice : sample.hideOnDevice;
            instance.addDoc(sample);
        });
    });
    fs.writeFileSync('./src/common/search-index.json', JSON.stringify(instance.toJSON()));
}

function getSamples(data, component, category) {
    return Object.keys(data).map(function (key) { return data[key]; })
        .find(function (item) { return item.name === component && item.category === category; });
}

/* Combines every src/<component>/sample.json into src/common/samplelist.ts and the search index. */
gulp.task('combine-samplelist', function () {
    return gulp.src(config.samplejson)
        .pipe(jsoncombine('samplelist.ts', function (data) {
            const result = [];
            let subCategory = [];
            let intId = 0;
            const addUID = function (pid, dt) {
                for (let i = 0; i < dt.length; i++) {
                    dt[i].uid = pid + i;
                    if (dt[i].hasOwnProperty('samples')) {
                        subCategory = [];
                        addUID('00' + intId + i, dt[i].samples);
                        intId++;
                    } else {
                        const index = subCategory.indexOf(dt[i].category);
                        if (index !== -1) {
                            dt[i].order = index;
                        } else {
                            subCategory.push(dt[i].category);
                            dt[i].order = subCategory.length - 1;
                        }
                    }
                }
            };
            Object.keys(sampleOrder).forEach(function (category, i) {
                sampleOrder[category].forEach(function (component) {
                    const currentData = getSamples(data, component, category);
                    currentData.order = i;
                    result.push(currentData);
                });
            });
            addUID('0', result);
            generateSearchIndex(result);
            const commonChunkSkip = config.cssComponent || [];
            return Buffer.from('export let samplesList : any =' + JSON.stringify(result) + ';\n\n' +
                'export let apiList:any={}\n\n export let skipCommonChunk: string[] = ' + JSON.stringify(commonChunkSkip) + ';');
        }))
        .pipe(gulp.dest('./src/common/'));
});

/* Generates src/router.config.ts with one route per sample (Demo Page). */
gulp.task('generate-routes', function (done) {
    let imports = '';
    const routes = [];
    glob.sync('./src/**/sample.json').forEach(function (file) {
        const curJson = JSON.parse(fs.readFileSync(file));
        curJson.samples.forEach(function (curSample) {
            if (!routes.length) {
                routes.push("{path: '/', redirect: '/tailwind3/" + curJson.directory + '/' + curSample.url + ".html'}");
            }
            const samplePath = curJson.directory + '/' + curSample.url;
            const identifier = curJson.name.split(' ').join('') + curSample.url.split('-').join('');
            const meta = { eCompName: curJson.name, eSampleName: curSample.name, eCategoryName: curSample.category };
            imports += 'import ' + identifier + ' from \'./' + samplePath + '.vue\'; \n';
            routes.push('{ path: \'/:theme/' + samplePath + '.html\', component: ' + identifier + ', meta: ' + JSON.stringify(meta) + ' }\n');
        });
    });
    fs.writeFileSync('./src/router.config.ts', imports + 'export default [' + routes + '];');
    done();
});

/* Copies static assets that samples and the sample browser request at runtime from public/src. */
gulp.task('copy-source', function (done) {
    shelljs.rm('-rf', './public/src');
    shelljs.mkdir('-p', './public/src/common/accessibility');
    shelljs.cp('-rf', './src/images', './public/src/');
    // The Source tab reads src/<component>/<sample>.vue; samples also fetch their own data and images at runtime.
    glob.sync('./src/*/sample.json').forEach(function (file) {
        shelljs.cp('-rf', path.dirname(file), './public/src/');
    });
    shelljs.cp('-f', './src/common/accessibility/axe.min.js', './public/src/common/accessibility/');
    done();
});

/* Removes the <div id="..."> element (with nested divs) so the StackBlitz project holds only the runnable sample. */
function removeDivById(source, id) {
    const open = new RegExp('[ \\t]*<div\\b[^>]*\\bid=["\']' + id + '["\'][^>]*>');
    const tag = /<(\/?)div\b[^>]*>/g;
    const start = open.exec(source);
    if (!start) {
        return source;
    }
    let depth = 1;
    tag.lastIndex = start.index + start[0].length;
    let match;
    while (depth > 0 && (match = tag.exec(source))) {
        depth += match[1] ? -1 : 1;
    }
    if (depth !== 0) {
        return source;
    }
    return removeDivById(source.slice(0, start.index).replace(/\n\s*$/, '\n') + source.slice(tag.lastIndex).replace(/^[ \t]*\r?\n/, ''), id);
}

/* Collects the sibling files (./data, ./title-bar, ...) a sample imports, recursively, keyed by their file name. */
function collectLocalImports(file, collected) {
    const source = fs.readFileSync(file, 'utf8');
    const pattern = /(?:from|import)\s*\(?\s*['"]\.\/([^'"\/]+)['"]/g;
    let match;
    while ((match = pattern.exec(source))) {
        const base = path.join(path.dirname(file), match[1]);
        const resolved = ['', '.ts', '.js', '.json', '.vue'].map(function (ext) { return base + ext; })
            .find(function (candidate) { return fs.existsSync(candidate) && fs.statSync(candidate).isFile(); });
        if (resolved && !collected[path.basename(resolved)]) {
            collected[path.basename(resolved)] = fs.readFileSync(resolved, 'utf8');
            if (/\.(ts|js|vue)$/.test(resolved)) {
                collectLocalImports(resolved, collected);
            }
        }
    }
    return collected;
}

/* Builds public/src/<component>/<sample>-stack.json, the payload "Edit in StackBlitz" posts to stackblitz.com. */
gulp.task('generate-stack', function (done) {
    const indexHtml = fs.readFileSync(stackTemplate, 'utf8').replace(/{{:CDN_LINK}}/g, stackCdn);
    const mainJs = "import { createApp } from 'vue';\nimport App from './App.vue';\n\ncreateApp(App).mount('#app');\n";
    const shims = 'declare module "*.vue" {\n    import { DefineComponent } from "vue";\n    const component: DefineComponent<{}, {}, any>;\n    export default component;\n}\n';
    const tsconfig = JSON.stringify({
        compilerOptions: { target: 'esnext', module: 'esnext', moduleResolution: 'node', strict: true, esModuleInterop: true, skipLibCheck: true, lib: ['esnext', 'dom'] },
        include: ['src/**/*']
    }, null, 2);
    const babelConfig = "module.exports = { presets: ['@vue/cli-plugin-babel/preset'] };\n";
    const vueConfig = 'module.exports = { runtimeCompiler: true };\n';

    glob.sync('./src/**/sample.json').forEach(function (file) {
        const curJson = JSON.parse(fs.readFileSync(file));
        curJson.samples.forEach(function (sample) {
            const vueFile = path.join(path.dirname(file), sample.url + '.vue');
            if (!fs.existsSync(vueFile)) {
                return;
            }
            const source = ['action-description', 'description'].reduce(removeDivById, fs.readFileSync(vueFile, 'utf8'));
            const localFiles = collectLocalImports(vueFile, {});
            const dependencies = { vue: '3.5.10' };
            [source].concat(Object.keys(localFiles).map(function (name) { return localFiles[name]; })).forEach(function (code) {
                (code.match(/(?:from|import)\s*\(?\s*['"](@syncfusion\/[^'"]+)['"]/g) || []).forEach(function (statement) {
                    dependencies[statement.replace(/^(?:from|import)\s*\(?\s*['"]|['"]$/g, '')] = '*';
                });
            });
            const packageJson = JSON.stringify({
                name: 'ej2-vue-sample',
                version: '1.0.0',
                private: true,
                scripts: { serve: 'vue-cli-service serve' },
                dependencies: dependencies,
                devDependencies: {
                    '@vue/cli-service': '5.0.8', '@vue/cli-plugin-babel': '5.0.8',
                    '@vue/cli-plugin-typescript': '5.0.8', typescript: '5.1.6'
                }
            }, null, 2);
            const stack = {
                'package.json': packageJson,
                'public/index.html': indexHtml,
                'src/main.js': mainJs,
                'src/App.vue': source,
                'src/vue-shims.d.ts': shims,
                'tsconfig.json': tsconfig,
                'babel.config.js': babelConfig,
                'vue.config.js': vueConfig,
                dependencies: JSON.stringify(dependencies)
            };
            Object.keys(localFiles).forEach(function (name) {
                if (/\.ts$/.test(name)) {
                    // The StackBlitz project is plain JavaScript: ship helper modules (data.ts, ...) as .js.
                    stack['src/' + name.replace(/\.ts$/, '.js')] = ts.transpileModule(localFiles[name], {
                        compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext }
                    }).outputText;
                } else {
                    stack['src/' + name] = localFiles[name];
                }
            });
            if (!/<script[^>]*\blang=["']ts["']/.test(source)) {
                ['src/vue-shims.d.ts', 'tsconfig.json'].forEach(function (key) { delete stack[key]; });
                const pkg = JSON.parse(stack['package.json']);
                delete pkg.devDependencies['@vue/cli-plugin-typescript'];
                delete pkg.devDependencies.typescript;
                stack['package.json'] = JSON.stringify(pkg, null, 2);
            }
            const target = path.join('./public/src', curJson.directory, sample.url + '-stack.json');
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.writeFileSync(target, JSON.stringify(stack));
        });
    });
    done();
});

gulp.task('build', gulp.series('combine-samplelist', 'generate-routes', 'copy-source', 'generate-stack'));

gulp.task('serve', gulp.series('build', function (done) {
    shelljs.exec('node --max_old_space_size=8192 node_modules/@vue/cli-service/bin/vue-cli-service.js serve', function (code) {
        done(code ? new Error('vue-cli-service serve exited with code ' + code) : undefined);
    });
}));
