<template>
  <div>
    <ejs-pdfviewer
      id="pdfviewer"
      :resourceUrl="resourceUrl"
      :documentLoad="documentLoad"
      :resourcesLoaded="resourcesLoaded"
      height="775px"
    >
    </ejs-pdfviewer>
  </div>
</template>
<script>
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  TextSearch,
  Annotation,
  FormFields,
  FormDesigner,
  PageOrganizer,
} from '@syncfusion/ej2-vue-pdfviewer';
import { PdfDocument, PdfBitmap } from '@syncfusion/ej2-pdf';
export default {
  mounted() {
    console.log('URL:', this.currentDocumentUrl);
  },
  watch: {
    'data.currentDocumentUrl': {
      immediate: true,
      handler() {
        this.loadDocument();
      },
    },
  },
  props: {
    currentUser: String,
    currentDocumentUrl: String,
    userDisplayName: Object,
  },
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
  },

  data: function () {
    return {
      resourceUrl:
        'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
    };
  },
  provide: {
    PdfViewer: [
      Toolbar,
      Magnification,
      Navigation,
      LinkAnnotation,
      BookmarkView,
      ThumbnailView,
      Print,
      TextSelection,
      TextSearch,
      Annotation,
      FormFields,
      FormDesigner,
      PageOrganizer,
    ],
  },

  methods: {
    loadDocument() {
      if (!this.currentDocumentUrl) {
        return;
      }

      this.prepareWatermarkedPayload().then((pdfData) => {
        const element = document.getElementById('pdfviewer');

        if (
          !element ||
          !element.ej2_instances ||
          !element.ej2_instances.length
        ) {
          return;
        }

        const viewer = element.ej2_instances[0];

        viewer.load(pdfData, '');
      });
    },
    resourcesLoaded() {
      this.prepareWatermarkedPayload().then((data) => {
        if (!data) {
          return;
        }
        const element = document.getElementById('pdfviewer');

        if (
          !element ||
          !element.ej2_instances ||
          !element.ej2_instances.length
        ) {
          return;
        }

        const viewer = element.ej2_instances[0];

        viewer.load(data, '');
      });
    },
    documentLoad() {
      const element = document.getElementById('pdfviewer');

      if (!element || !element.ej2_instances || !element.ej2_instances.length) {
        return;
      }

      const viewer = element.ej2_instances[0];

      if (this.currentUser === 'User1') {
        this.applyEditorMode(viewer);
      } else {
        this.applyViewerMode(viewer);
      }
    },
    prepareWatermarkedPayload() {
      if (!this.currentDocumentUrl) {
        return Promise.resolve('');
      }

      return this.loadOriginalPdfBlob(this.currentDocumentUrl)
        .then((blob) => {
          return this.applyUserWatermarkToBlob(blob, this.currentUser);
        })
        .then((base64) => {
          return 'data:application/pdf;base64,' + base64;
        })
        .catch(() => {
          return this.currentDocumentUrl;
        });
    },
    applyViewerMode(viewer) {
      viewer.textFieldSettings = {
        isReadOnly: true,
      };

      viewer.radioButtonFieldSettings = {
        isReadOnly: true,
      };

      viewer.DropdownFieldSettings = {
        isReadOnly: true,
      };

      viewer.checkBoxFieldSettings = {
        isReadOnly: true,
      };

      viewer.signatureFieldSettings = {
        isReadOnly: true,
      };

      viewer.listBoxFieldSettings = {
        isReadOnly: true,
      };

      viewer.passwordFieldSettings = {
        isReadOnly: true,
      };

      viewer.initialFieldSettings = {
        isReadOnly: true,
      };

      viewer.contextMenuOption = 'None';

      viewer.annotationSettings = {
        isLock: true,
        author: this.currentUser,
      };

      viewer.enableStickyNotesAnnotation = false;

      viewer.enablePageOrganizer = false;

      viewer.toolbarSettings = {
        showTooltip: true,
        toolbarItems: ['PageNavigationTool', 'MagnificationTool', 'PanTool'],
      };
    },
    applyEditorMode(viewer) {
      viewer.contextMenuOption = 'RightClick';

      viewer.annotationSettings = {
        isLock: false,
        author: this.currentUser,
      };

      viewer.enableStickyNotesAnnotation = true;

      viewer.enablePageOrganizer = true;

      viewer.toolbarSettings = {
        showTooltip: true,

        toolbarItems: [
          'UndoRedoTool',
          'PageNavigationTool',
          'MagnificationTool',
          'PanTool',
          'SelectionTool',
          'CommentTool',
          'SubmitForm',
          'AnnotationEditTool',
          'FormDesignerEditTool',
          'SearchOption',
          'PrintOption',
          'DownloadOption',
        ],

        annotationToolbarItems: [
          'HighlightTool',
          'UnderlineTool',
          'StrikethroughTool',
          'SquigglyTool',
          'ColorEditTool',
          'OpacityEditTool',
          'AnnotationDeleteTool',
          'StampAnnotationTool',
          'HandWrittenSignatureTool',
          'InkAnnotationTool',
          'InkEraserTool',
          'ShapeTool',
          'CalibrateTool',
          'StrokeColorEditTool',
          'ThicknessEditTool',
          'FreeTextAnnotationTool',
          'FontFamilyAnnotationTool',
          'FontSizeAnnotationTool',
          'FontStylesAnnotationTool',
          'FontAlignAnnotationTool',
          'FontColorAnnotationTool',
          'CommentPanelTool',
        ],

        formDesignerToolbarItems: [
          'TextboxTool',
          'PasswordTool',
          'CheckBoxTool',
          'RadioButtonTool',
          'DropdownTool',
          'ListboxTool',
          'DrawSignatureTool',
          'DeleteTool',
        ],
      };
    },
    loadOriginalPdfBlob: async function (pdfUrl) {
      const response = await fetch(pdfUrl);
      if (!response.ok) {
        throw new Error('Failed to fetch PDF: ' + response.status);
      }
      return response.blob();
    },
    uint8ArrayToBase64: function (bytes) {
      let binary = '';
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary);
    },
    readBlobAsUint8Array: async function (blob) {
      const arrayBuffer = await blob.arrayBuffer();
      return new Uint8Array(arrayBuffer);
    },
    initWatermarkImage: function (userValue, pageSize) {
      const canvas = document.createElement('canvas');
      canvas.width = pageSize.width;
      canvas.height = pageSize.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return canvas.toDataURL();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const text = userValue + '@example.com';
      const fontSize = Math.min(canvas.width, canvas.height) * 0.06;
      ctx.font = 'bold ' + fontSize + 'px Arial';
      ctx.fillStyle = 'rgba(255, 0, 0, 1)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.3;

      const textWidth = ctx.measureText(text).width;
      const textHeight = fontSize;
      const padding = Math.min(canvas.width, canvas.height) * 0.1;
      const spacingX = textWidth + padding;
      const spacingY = textHeight + padding;

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 4);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);

      for (let y = -canvas.height; y < canvas.height * 2; y += spacingY) {
        for (let x = -canvas.width; x < canvas.width * 2; x += spacingX) {
          ctx.fillText(text, x, y);
        }
      }

      return canvas.toDataURL();
    },
    applyUserWatermarkToBlob: async function (sourceBlob, userValue) {
      const pdfBytes = await this.readBlobAsUint8Array(sourceBlob);
      const loadedDocument = new PdfDocument(pdfBytes);
      const displayName = this.userDisplayName[userValue];
      const page = loadedDocument.getPage(0);
      const imageDataUrl = this.initWatermarkImage(displayName, {
        width: page.size.width,
        height: page.size.height,
      });

      const base64ImageData = imageDataUrl.split(',')[1];
      const image = new PdfBitmap(base64ImageData);

      for (let i = 0; i < loadedDocument.pageCount; i++) {
        const currentPage = loadedDocument.getPage(i);
        const graphics = currentPage.graphics;
        graphics.drawImage(image, {
          x: 0,
          y: 0,
          width: currentPage.size.width,
          height: currentPage.size.height,
        });
      }

      const watermarkedPdf = loadedDocument.save();
      return this.uint8ArrayToBase64(watermarkedPdf);
    },
  },
};
</script>