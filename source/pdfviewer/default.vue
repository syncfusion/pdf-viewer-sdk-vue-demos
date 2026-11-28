<template>
    <div>
        <div class="control-section">
            
            <ejs-pdfviewer 
                id="pdfviewer" 
                ref="pdfviewer" 
                :documentPath="documentPath"
                :resourceUrl="resourceUrl">
            </ejs-pdfviewer>
        </div>
       <div id="action-description">
            <p>This sample demonstrate the core features of PDF Viewer such as PDF viewing, printing, navigation, text search and selection, zooming, panning etc. with its built-in toolbar.</p>
       </div>
 
       <div id="description">
            <p>
                This sample demonstrates the default rendering of the Syncfusion React PDF Viewer component with its built-in toolbar. The viewer loads a PDF document and
                provides support for viewing, page navigation, magnification, panning, text selection and copying, text search with match case, bookmark navigation, thumbnail view, hyperlink navigation, printing, and annotation and form field support.
            </p>

            <p><strong>Key Features</strong></p>
            <ul>
            <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents from a remote URL with the default built-in toolbar.</li>
            <li><strong>Page navigation</strong> - Navigate through pages using the built-in toolbar with previous, next, and direct page number input.</li>
            <li><strong>Magnification and panning</strong> - Zoom in, zoom out, fit-to-page, and pan across document pages for comfortable viewing.</li>
            <li><strong>Text selection and search</strong> - Select, copy, and search for text within the document with match case support.</li>
            <li><strong>Bookmark and thumbnail navigation</strong> - Navigate via bookmarks and page thumbnail overview panels.</li>
            <li><strong>Hyperlink navigation</strong> - Click in-document hyperlinks to navigate to linked destinations.</li>
            <li><strong>Print PDF documents</strong> - Print the loaded PDF document directly from the viewer toolbar.</li>
            <li><strong>Annotation and form field support</strong> - Includes injected modules for annotations, form fields, form designer, and page organizer.</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/getting-started">Getting Started with Vue PDF Viewer</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/toolbar-customization/primary-toolbar">Toolbar Customization</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/magnification">Magnification</a></li>
            </ul>

            <p><strong>More Resources</strong></p>
            <ul>
            <li><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
            <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/vue-pdf-viewer">Vue PDF Viewer Overview</a></li>
            </ul>
        </div>
    </div>
</template>
<style scoped>
	#pdfviewer {
		height: calc(100vh - 230px);
	}


</style>
<script>
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer } from "@syncfusion/ej2-vue-pdfviewer";

export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent
    },
    data: function() {
        return {
			documentPath:'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib'}
    },
	provide: {
      PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]
    },
    methods: {
    }
};
</script>