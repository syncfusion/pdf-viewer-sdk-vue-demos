import { createApp } from 'vue';
import { samplesList } from './common/samplelist';

// Standalone ("Open in New Window") entry: mounts one sample component, resolved from <component>/<sample>/ in the URL.
const segments: string[] = location.pathname.replace(/index\.html$/, '').split('/').filter(Boolean);
const directory: string = segments[segments.length - 2];
const sampleUrl: string = segments[segments.length - 1];

const component: any = (samplesList as any[]).find((item: any) => item.directory === directory);
const sample: any = component && component.samples.find((item: any) => item.url === sampleUrl);

if (!sample) {
    document.getElementById('app')!.textContent = 'Sample not found.';
} else {
    document.title = `Vue ${component.name} ${sample.name} Example - Syncfusion`;
    document.getElementById('nw-title')!.textContent = `Example of ${sample.url} in Vue ${directory}`;
    document.getElementById('nw-component')!.textContent = component.name;
    document.getElementById('nw-sample')!.textContent = sample.name;
    (document.getElementById('nw-component-link') as HTMLAnchorElement).href = `./#/tailwind3/${directory}/${sample.url}.html`;

    const module: any = require(`./${directory}/${sampleUrl}.vue`);
    createApp(module.default).mount('#app');
    // The sample renders its own descriptions; copy them out of the (hidden) app container.
    const actionDescription: HTMLElement | null = document.querySelector('#app #action-description');
    const description: HTMLElement | null = document.querySelector('#app #description');
    if (actionDescription) {
        document.getElementById('actionDes')!.innerHTML = actionDescription.innerHTML;
    }
    if (description) {
        document.getElementById('description-target')!.appendChild(description.cloneNode(true));
    }
}
