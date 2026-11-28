/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/pdfviewer/user-restrictions-viewer/main.js"
/*!************************************************************!*\
  !*** ./Samples/pdfviewer/user-restrictions-viewer/main.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/pdfviewer/user-restrictions-viewer/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/main.js?\n}");

/***/ },

/***/ "./Samples/pdfviewer/user-restrictions-viewer/App.vue"
/*!************************************************************!*\
  !*** ./Samples/pdfviewer/user-restrictions-viewer/App.vue ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_aa55e3f2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=aa55e3f2 */ \"./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2\");\n/* harmony import */ var _App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js */ \"./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_aa55e3f2__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/pdfviewer/user-restrictions-viewer/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js"
/*!********************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js ***!
  \********************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @syncfusion/ej2-vue-pdfviewer */ \"./node_modules/@syncfusion/ej2-vue-pdfviewer/index.js\");\n/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @syncfusion/ej2-pdf */ \"./node_modules/@syncfusion/ej2-pdf/index.js\");\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n  mounted() {\n    console.log('URL:', this.currentDocumentUrl);\n  },\n  watch: {\n    'data.currentDocumentUrl': {\n      immediate: true,\n      handler() {\n        this.loadDocument();\n      },\n    },\n  },\n  props: {\n    currentUser: String,\n    currentDocumentUrl: String,\n    userDisplayName: Object,\n  },\n  components: {\n    'ejs-pdfviewer': _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.PdfViewerComponent,\n  },\n\n  data: function () {\n    return {\n      resourceUrl:\n        'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',\n    };\n  },\n  provide: {\n    PdfViewer: [\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.Toolbar,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.Magnification,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.Navigation,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.LinkAnnotation,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.BookmarkView,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.ThumbnailView,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.Print,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.TextSelection,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.TextSearch,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.Annotation,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.FormFields,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.FormDesigner,\n      _syncfusion_ej2_vue_pdfviewer__WEBPACK_IMPORTED_MODULE_0__.PageOrganizer,\n    ],\n  },\n\n  methods: {\n    loadDocument() {\n      if (!this.currentDocumentUrl) {\n        return;\n      }\n\n      this.prepareWatermarkedPayload().then((pdfData) => {\n        const element = document.getElementById('pdfviewer');\n\n        if (\n          !element ||\n          !element.ej2_instances ||\n          !element.ej2_instances.length\n        ) {\n          return;\n        }\n\n        const viewer = element.ej2_instances[0];\n\n        viewer.load(pdfData, '');\n      });\n    },\n    resourcesLoaded() {\n      this.prepareWatermarkedPayload().then((data) => {\n        if (!data) {\n          return;\n        }\n        const element = document.getElementById('pdfviewer');\n\n        if (\n          !element ||\n          !element.ej2_instances ||\n          !element.ej2_instances.length\n        ) {\n          return;\n        }\n\n        const viewer = element.ej2_instances[0];\n\n        viewer.load(data, '');\n      });\n    },\n    documentLoad() {\n      const element = document.getElementById('pdfviewer');\n\n      if (!element || !element.ej2_instances || !element.ej2_instances.length) {\n        return;\n      }\n\n      const viewer = element.ej2_instances[0];\n\n      if (this.currentUser === 'User1') {\n        this.applyEditorMode(viewer);\n      } else {\n        this.applyViewerMode(viewer);\n      }\n    },\n    prepareWatermarkedPayload() {\n      if (!this.currentDocumentUrl) {\n        return Promise.resolve('');\n      }\n\n      return this.loadOriginalPdfBlob(this.currentDocumentUrl)\n        .then((blob) => {\n          return this.applyUserWatermarkToBlob(blob, this.currentUser);\n        })\n        .then((base64) => {\n          return 'data:application/pdf;base64,' + base64;\n        })\n        .catch(() => {\n          return this.currentDocumentUrl;\n        });\n    },\n    applyViewerMode(viewer) {\n      viewer.textFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.radioButtonFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.DropdownFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.checkBoxFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.signatureFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.listBoxFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.passwordFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.initialFieldSettings = {\n        isReadOnly: true,\n      };\n\n      viewer.contextMenuOption = 'None';\n\n      viewer.annotationSettings = {\n        isLock: true,\n        author: this.currentUser,\n      };\n\n      viewer.enableStickyNotesAnnotation = false;\n\n      viewer.enablePageOrganizer = false;\n\n      viewer.toolbarSettings = {\n        showTooltip: true,\n        toolbarItems: ['PageNavigationTool', 'MagnificationTool', 'PanTool'],\n      };\n    },\n    applyEditorMode(viewer) {\n      viewer.contextMenuOption = 'RightClick';\n\n      viewer.annotationSettings = {\n        isLock: false,\n        author: this.currentUser,\n      };\n\n      viewer.enableStickyNotesAnnotation = true;\n\n      viewer.enablePageOrganizer = true;\n\n      viewer.toolbarSettings = {\n        showTooltip: true,\n\n        toolbarItems: [\n          'UndoRedoTool',\n          'PageNavigationTool',\n          'MagnificationTool',\n          'PanTool',\n          'SelectionTool',\n          'CommentTool',\n          'SubmitForm',\n          'AnnotationEditTool',\n          'FormDesignerEditTool',\n          'SearchOption',\n          'PrintOption',\n          'DownloadOption',\n        ],\n\n        annotationToolbarItems: [\n          'HighlightTool',\n          'UnderlineTool',\n          'StrikethroughTool',\n          'SquigglyTool',\n          'ColorEditTool',\n          'OpacityEditTool',\n          'AnnotationDeleteTool',\n          'StampAnnotationTool',\n          'HandWrittenSignatureTool',\n          'InkAnnotationTool',\n          'InkEraserTool',\n          'ShapeTool',\n          'CalibrateTool',\n          'StrokeColorEditTool',\n          'ThicknessEditTool',\n          'FreeTextAnnotationTool',\n          'FontFamilyAnnotationTool',\n          'FontSizeAnnotationTool',\n          'FontStylesAnnotationTool',\n          'FontAlignAnnotationTool',\n          'FontColorAnnotationTool',\n          'CommentPanelTool',\n        ],\n\n        formDesignerToolbarItems: [\n          'TextboxTool',\n          'PasswordTool',\n          'CheckBoxTool',\n          'RadioButtonTool',\n          'DropdownTool',\n          'ListboxTool',\n          'DrawSignatureTool',\n          'DeleteTool',\n        ],\n      };\n    },\n    loadOriginalPdfBlob: async function (pdfUrl) {\n      const response = await fetch(pdfUrl);\n      if (!response.ok) {\n        throw new Error('Failed to fetch PDF: ' + response.status);\n      }\n      return response.blob();\n    },\n    uint8ArrayToBase64: function (bytes) {\n      let binary = '';\n      for (let i = 0; i < bytes.length; i++) {\n        binary += String.fromCharCode(bytes[i]);\n      }\n      return btoa(binary);\n    },\n    readBlobAsUint8Array: async function (blob) {\n      const arrayBuffer = await blob.arrayBuffer();\n      return new Uint8Array(arrayBuffer);\n    },\n    initWatermarkImage: function (userValue, pageSize) {\n      const canvas = document.createElement('canvas');\n      canvas.width = pageSize.width;\n      canvas.height = pageSize.height;\n      const ctx = canvas.getContext('2d');\n      if (!ctx) return canvas.toDataURL();\n\n      ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n      const text = userValue + '@example.com';\n      const fontSize = Math.min(canvas.width, canvas.height) * 0.06;\n      ctx.font = 'bold ' + fontSize + 'px Arial';\n      ctx.fillStyle = 'rgba(255, 0, 0, 1)';\n      ctx.textAlign = 'center';\n      ctx.textBaseline = 'middle';\n      ctx.globalAlpha = 0.3;\n\n      const textWidth = ctx.measureText(text).width;\n      const textHeight = fontSize;\n      const padding = Math.min(canvas.width, canvas.height) * 0.1;\n      const spacingX = textWidth + padding;\n      const spacingY = textHeight + padding;\n\n      ctx.translate(canvas.width / 2, canvas.height / 2);\n      ctx.rotate(-Math.PI / 4);\n      ctx.translate(-canvas.width / 2, -canvas.height / 2);\n\n      for (let y = -canvas.height; y < canvas.height * 2; y += spacingY) {\n        for (let x = -canvas.width; x < canvas.width * 2; x += spacingX) {\n          ctx.fillText(text, x, y);\n        }\n      }\n\n      return canvas.toDataURL();\n    },\n    applyUserWatermarkToBlob: async function (sourceBlob, userValue) {\n      const pdfBytes = await this.readBlobAsUint8Array(sourceBlob);\n      const loadedDocument = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__.PdfDocument(pdfBytes);\n      const displayName = this.userDisplayName[userValue];\n      const page = loadedDocument.getPage(0);\n      const imageDataUrl = this.initWatermarkImage(displayName, {\n        width: page.size.width,\n        height: page.size.height,\n      });\n\n      const base64ImageData = imageDataUrl.split(',')[1];\n      const image = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__.PdfBitmap(base64ImageData);\n\n      for (let i = 0; i < loadedDocument.pageCount; i++) {\n        const currentPage = loadedDocument.getPage(i);\n        const graphics = currentPage.graphics;\n        graphics.drawImage(image, {\n          x: 0,\n          y: 0,\n          width: currentPage.size.width,\n          height: currentPage.size.height,\n        });\n      }\n\n      const watermarkedPdf = loadedDocument.save();\n      return this.uint8ArrayToBase64(watermarkedPdf);\n    },\n  },\n});\n\n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/App.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ },

/***/ "./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js"
/*!************************************************************************************!*\
  !*** ./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=script&lang=js\");\n \n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/App.vue?\n}");

/***/ },

/***/ "./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2"
/*!******************************************************************************************!*\
  !*** ./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2 ***!
  \******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_aa55e3f2__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_aa55e3f2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=aa55e3f2 */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2\");\n\n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2"
/*!************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/pdfviewer/user-restrictions-viewer/App.vue?vue&type=template&id=aa55e3f2 ***!
  \************************************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  const _component_ejs_pdfviewer = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-pdfviewer\")\n\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", null, [\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_pdfviewer, {\n      id: \"pdfviewer\",\n      resourceUrl: _ctx.resourceUrl,\n      documentLoad: $options.documentLoad,\n      resourcesLoaded: $options.resourcesLoaded,\n      height: \"775px\"\n    }, null, 8 /* PROPS */, [\"resourceUrl\", \"documentLoad\", \"resourcesLoaded\"])\n  ]))\n}\n\n//# sourceURL=webpack://ej2-pdfviewer-vue-samples/./Samples/pdfviewer/user-restrictions-viewer/App.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			let notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn, priority] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (((priority & 1) === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"pdfviewer/user-restrictions-viewer/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = self["webpackChunkej2_pdfviewer_vue_samples"] = self["webpackChunkej2_pdfviewer_vue_samples"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/pdfviewer/user-restrictions-viewer/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;