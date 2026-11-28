<template>
    <div>
        <div class="control-section">
            <ejs-pdfviewer 
                id="pdfviewer" 
                ref="pdfviewer" 
                :documentPath="documentPath"
                :resourceUrl="resourceUrl"
                :toolbarSettings="toolbarSettings"
                :documentLoad="documentLoad">
            </ejs-pdfviewer>
        </div>
       <div id="action-description">
            <p> The `PDF Viewer` includes support for redaction annotations, enabling users to permanently remove sensitive or confidential information from PDF files. This feature offers a straightforward and effective redaction process, allowing secure content management directly within the viewer interface. </p>
        </div>

        <div id="description">
            <p> This sample demonstrates the redaction feature of the PDF Viewer, which lets users permanently remove sensitive or confidential information from PDF files. Users can select redaction areas on one or multiple pages, customize the redaction properties, then click the Redact button to permanently remove the marked content and reload the updated document into the viewer.</p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Add redaction annotations to mark sensitive content for removal</li>
                <li>Customize redaction annotation properties</li>
                <li>Redact content across one or multiple pages</li>
                <li>Permanently remove marked content by applying redaction</li>
                <li>Reload the redacted document into the PDF Viewer after applying redaction</li>
                <li>Redaction toolbar shown via <code>toolbar.showRedactionToolbar</code></li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/redaction/overview">Redaction</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/annotation/text-markup-annotation">Annotation</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/toolbar-customization/primary-toolbar">Toolbar Customization</a></li>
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

.flex-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
}

.render-mode-info {
    background: none;
    border: none;
    padding-left: 0px;
}

.render-mode-info .render-mode-info-icon {
    height: 16px;
    width: 16px;
}

.switchLabel {
    font-family: "Segoe UI", "GeezaPro", "DejaVu Serif", sans-serif;        
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0.24px;
    text-align: right;
    font-size: 14px;
    margin-bottom: 3px;
}

.render-mode-info .render-mode-info-icon::before {
    line-height: normal;
}

.buttonSwitch {
    Width: 40px;
    Height: 24px;
}

</style>
<script>
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer } from "@syncfusion/ej2-vue-pdfviewer";

export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent,
    },
    data: function() {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
            toolbarSettings: {
                showTooltip: true,
                toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool', 'RedactionEditTool', 'FormDesignerEditTool', 'SearchOption', 'PrintOption', 'DownloadOption']
            }
        };
    },

	provide: {
      PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]
    },
    methods: {
        documentLoad: function (args) {
            var viewer = this.$refs.pdfviewer.ej2Instances;
            viewer.toolbar.showRedactionToolbar(true);
            viewer.dataBind();
        },
    }
};
</script>