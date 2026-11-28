<template>
    <div>
        <div class="control-section">
            <ejs-pdfviewer
            id="pdfviewer" 
            ref="pdfviewer" 
            :documentPath="documentPath" 
            :documentLoad="documentLoad"
            :resourceUrl="resourceUrl">
            </ejs-pdfviewer>
        </div>
        <div id="action-description">
            <p>This sample demonstrates the Handwritten signature and initial support of the PDF Viewer. The signature or
                initial support reduces the paperwork of reviewing the contents and it is verified digitally.</p>
        </div>

        <div id="description">
            <p>
                This sample demonstrates handwritten signature and initial annotation support in the PDF Viewer. The signature and initial annotation support reduces the paperwork of reviewing contents and provides a way to sign documents.
            </p>

            <p><strong>Key Features</strong></p>
            <ul>
            <li>Add handwritten signatures to PDF documents</li>
            <li>Add handwritten initials to PDF documents</li>
            <li>Open the signature dialog programmatically using <code>setAnnotationMode</code></li>
            <li>Edit and manage signature annotations</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/annotation/signature-annotation">Handwritten Signature</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/annotation/text-markup-annotation">Annotation Overview</a></li>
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
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer } from "@syncfusion/ej2-vue-pdfviewer";
var isInitialLoading = false;
export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent
    },
    data: function () {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pdf/handwritten-signature.pdf',
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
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
            if(isInitialLoading){
                this.$refs.pdfviewer.ej2Instances.annotationModule.setAnnotationMode('HandWrittenSignature');
                isInitialLoading = false;
            }
        },
    }
};
</script>