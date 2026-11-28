<template>
    <div>
        <div class="control-section">
            
            <ejs-pdfviewer 
                id="pdfviewer" 
                ref="pdfviewer" 
                :documentPath="documentPath"
                :documentLoad="documentLoad"
                :resourceUrl="resourceUrl"
                :pageOrganizerSettings="pageOrganizerSettings">
            </ejs-pdfviewer>
        </div>
       <div id="action-description">
        <p>This sample showcases the page organization features of the PDF Viewer component, allowing users to effortlessly insert, delete, rearrange, copy, import, undo, redo, and rotate pages. Additionally, users can select all pages for collective adjustments and save changes instantly or download the edited document.</p>
       </div>
 
       <div id="description">
            <p>
                This sample showcases the comprehensive page organization capabilities of the PDF Viewer component. The Page Organizer dialog opens automatically on document load, allowing users to insert, delete, rearrange, copy, import, rotate, and extract pages, with updates reflected in the viewer when changes are saved.
            </p>

            <p><strong>Key Features</strong></p>
                <ul>
                <li>Insert new pages to integrate additional content</li>
                <li>Remove unnecessary pages to streamline document management</li>
                <li>Rotate pages clockwise or counterclockwise to resolve orientation issues</li>
                <li>Select all pages for uniform adjustments and modifications</li>
                <li>Rearrange pages by dragging and dropping thumbnails to the desired position</li>
                <li>Copy selected pages and duplicates are added next to the originals</li>
                <li>Import external documents next to a selected thumbnail or at the start</li>
                <li>Save As to download the modified PDF document</li>
                <li>Zoom page thumbnails in or out using the slider or keyboard accessibility</li>
                <li>Extract pages into separate files or a combined document</li>
                </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/copy-pages">Copy Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/insert-blank-pages">Insert Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/reorder-pages">Reorder Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/remove-pages">Remove Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/import-pages">Import Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/organize-pages/rotate-pages">Rotate Pages</a></li>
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
		height: 640px;
	}

</style>
<script>
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer} from "@syncfusion/ej2-vue-pdfviewer";
var isInitialLoading = false;
export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent
    },
    data: function() {
        return {
			documentPath:'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
            pageOrganizerSettings: { showImageZoomingSlider: true },
            isInitialLoading: true
        }
    },
    mounted() {
        isInitialLoading = true;
    },

	provide: {
      PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]
    },
    methods: {
        documentLoad: function (args) {
            if(isInitialLoading)
            {
                this.$refs.pdfviewer.ej2Instances.isPageOrganizerOpen = true;
                isInitialLoading = false;
            }
            else{
                this.$refs.pdfviewer.ej2Instances.isPageOrganizerOpen = false;
            }
        },

    }
};
</script>