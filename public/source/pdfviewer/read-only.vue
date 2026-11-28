<template>
    <div>
        <div class="control-section">
        
        <ejs-pdfviewer 
            id="pdfviewer" 
            ref="pdfviewer" 
            :documentPath="documentPath"
            :resourceUrl="resourceUrl"
            :created="created"
            :documentLoad="documentLoad"
            :toolbarSettings="toolbarSettings"
            :annotationSettings="annotationSettings"
            :enableAnnotationToolbar="false"
            :enablePageOrganizer="false"
            :enableDownload="false"
            >
        </ejs-pdfviewer>
        </div>
       <div id="action-description">
       <p>The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations and form fields.</p>
       </div> 
       <div id="description">
        <p>
            This sample showcases the PDF Viewer operating in read-only mode, which restricts the ability to make changes to annotations and form fields. Annotations are locked, form fields are set to read-only, the annotation toolbar and sticky notes are disabled, the context menu is hidden, page organization is disabled, and download is disabled, while still allowing viewing, navigation, text search and selection, zooming, panning, and printing.
        </p>
        <p><strong>Key Features</strong></p>
            <ul>
                <li>Read-only mode with locked annotations via <code>annotationSettings</code></li>
                <li>All form fields set to read-only programmatically using <code>formDesignerModule.updateFormField</code></li>
                <li>Annotation toolbar and sticky notes annotations disabled</li>
                <li>Context menu option set to None to prevent right-click interactions</li>
                <li>Page Organizer disabled to prevent page rearrangement</li>
                <li>Download disabled to prevent document export</li>
                <li>Customized toolbar with Open, Page Navigation, Magnification, Pan, and Print items only</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/annotation/text-markup-annotation">Annotation Permission</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/forms/manage-form-fields/customize-form-fields">Form Field Settings</a></li>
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


</style>
<script>
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner } from "@syncfusion/ej2-vue-pdfviewer";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";

export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent,
        'ejs-switch': SwitchComponent 
    },
    data: function() {
        return {
			documentPath:'https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf',
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
            toolbarSettings:{ showTooltip : true, toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']},
            enableStickyNotesAnnotation:false,
            annotationSettings:{isLock:true},
        }
           
    },
	provide: {
      PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner]
    },
    methods: {
        // Initialize switchObj within the mounted hook

        created: function (args) { 
            var viewer = document.getElementById('pdfviewer').ej2_instances[0];
            viewer.contextMenuOption="None";
            viewer.dataBind();
        },
        documentLoad: function (args){
            var viewer = document.getElementById('pdfviewer').ej2_instances[0];
            var formField = viewer.retrieveFormFields();
            for (var x = 0; x < formField.length; x++) {
                viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
                isReadOnly: true,
                });
            }
        },
    }
};
</script>