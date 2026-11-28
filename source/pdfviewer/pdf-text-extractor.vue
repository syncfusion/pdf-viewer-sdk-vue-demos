<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper"><input id="fileUpload" type="file" accept=".pdf" style="display:none" @change="onFileSelected" />
        <!-- Desktop Toolbar -->
        <ejs-toolbar id="desktopToolbarContainer" ref="desktopToolbar"  cssClass = "e-pv-toolbar" :clicked="handleDesktopToolbarClick">
          <e-items>
            <e-item :prefixIcon="'e-icons e-folder'" id="file_Open" :tooltipText="'Open'" :click="onFileOpenClick"></e-item>
            <e-item :prefixIcon="'e-icons e-save'" id="save" :tooltipText="'Save'" :click="onSaveClick"></e-item>
            <e-item :prefixIcon="'e-icons e-chevron-left'" id="previous_page" :tooltipText="uiStrings.previousPage" align="Center" :click="onPreviousPageClick"></e-item>
            <e-item :prefixIcon="'e-icons e-chevron-right'" id="next_page" :tooltipText="uiStrings.nextPage" align="Center" :click="onNextPageClick"></e-item>
            <e-item :prefixIcon="'e-icons e-circle-add'" id="zoom_in" :tooltipText="uiStrings.zoomIn" align="Center" :click="onZoomInClick"></e-item>
            <e-item :prefixIcon="'e-icons e-circle-remove'" id="zoom_out" :tooltipText="uiStrings.zoomOut" align="Center" :click="onZoomOutClick"></e-item>
            <e-item type="Separator" :tooltipText="'separator'" align="Center"></e-item>
            <e-item :prefixIcon="'e-icons e-mouse-pointer'" id="text_selection_tool" align="Center" :tooltipText="uiStrings.textSelection" :click="onTextSelectionClick"></e-item>
            <e-item :prefixIcon="'e-icons e-pan'" id="pan_tool" align="Center" :tooltipText="uiStrings.pan" :click="onPanClick"></e-item>
            <e-item type="Separator" :tooltipText="'separator'" align="Center"></e-item>
            <e-item align="Center" :tooltipText="uiStrings.selectArea" template="template">
              <template v-slot:template>
                <ejs-splitbutton iconCss="e-icons e-frame-custom" :items="selectAreaItems" :click="handleSelectArea" :select="onSelectAreaItemSelect"></ejs-splitbutton>
              </template>
            </e-item>
            <e-item :prefixIcon="'e-icons e-extract-page'" id="extractText" :tooltipText="uiStrings.extractText" align="Center" :click="onExtractTextClick"></e-item>
            <e-item :prefixIcon="'e-icons e-print'" :tooltipText="uiStrings.print" id="print" align="Right" :click="onPrintClick"></e-item>
          </e-items>
        </ejs-toolbar>
        <ejs-toolbar id="mobileToolbarContainer" ref="mobileToolbar"  cssClass = "e-pv-toolbar" overflowMode="Scrollable" :clicked="handleMobileToolbarClick">
          <e-items>
            <e-item :prefixIcon="'e-icons e-chevron-left'" id="mobilePreviousPage" :tooltipText="uiStrings.previousPage" align="Center" :click="onPreviousPageClick"></e-item>
            <e-item :prefixIcon="'e-icons e-chevron-right'" id="mobileNextPage" :tooltipText="uiStrings.nextPage" align="Center" :click="onNextPageClick"></e-item>
            <e-item :prefixIcon="'e-icons e-zoom-in'" id="mobileZoomIn" :tooltipText="uiStrings.zoomIn" align="Center" :click="onZoomInClick"></e-item>
            <e-item :prefixIcon="'e-icons e-zoom-out'" id="mobileZoomOut" :tooltipText="uiStrings.zoomOut" align="Center" :click="onZoomOutClick"></e-item>
            <e-item :prefixIcon="'e-icons e-mouse-pointer'" id="mobileSelection" :tooltipText="uiStrings.textSelection" align="Center" :click="onTextSelectionClick"></e-item>
            <e-item :prefixIcon="'e-icons e-pan'" id="mobilePan" :tooltipText="uiStrings.pan" align="Center" :click="onPanClick"></e-item>
            <e-item align="Center" :tooltipText="uiStrings.selectArea" template="template">
              <template v-slot:template>
                <ejs-splitbutton iconCss="e-icons e-frame-custom" :items="selectAreaItems" :click="handleSelectArea" :select="onSelectAreaItemSelect"></ejs-splitbutton>
              </template>
            </e-item>
            <e-item :prefixIcon="'e-icons e-extract-page'" id="mobileExtractText" :tooltipText="uiStrings.extractText" align="Center" :click="onExtractTextClick"></e-item>
            <e-item :prefixIcon="'e-icons e-print'" id="mobilePrint" :tooltipText="uiStrings.print" align="Center" :click="onPrintClick"></e-item>
          </e-items>
        </ejs-toolbar>
        <!-- PDF Viewer -->
        <div id="container_wrapper">
          <div id="container">
            <ejs-pdfviewer id="pdfviewer" ref="pdfviewer" :documentPath="documentPath" :resourceUrl="resourceUrl" :enableToolbar="false" :enableNavigationToolbar="false" :enableAnnotationToolbar="false" :enableCommentPanel="false" :contextMenuOption="'None'" :enableAnnotation="true" :rectangleSettings="rectangleSettings" :pageChange="onPageChange" :zoomChange="onZoomChange" :documentLoad="onDocumentLoad" :annotationAdd="onAnnotationAdd"></ejs-pdfviewer>
          </div>
        </div>
        <!-- Extract Text Dialog -->
        <ejs-dialog id="extractTextDialog" ref="extractDialog" :header="uiStrings.extractText" :isModal="true" :visible="false" :showCloseIcon="true" :closeOnEscape="true" :width="dialogWidth" :buttons="dialogButtons">
          <div class="extract-container">
            <div id="directExtractionOptions">
              <div class="page-selector-wrap">
                <ejs-multiselect id="pageSelector" ref="pageSelector" :width="'200px'" :popupWidth="'200px'" :popupHeight="'250px'" :mode="'CheckBox'" :showDropDownIcon="true" :showSelectAll="true" :showClearButton="false" :dataSource="pageOptions" :value="['current']" :fields="pageSelectorFields" :change="handlePageSelection"></ejs-multiselect>
              </div>
              <span id="extractionStatusText"></span>
            </div>
            <div class="e-card extract-card">
              <div class="e-card-header extract-card-header">
                <span id="cardHeaderTitle" class="extract-card-title"></span>
                <button type="button" id="dialogClipboardCopyBtn" class="extract-copy-btn" title="Copy to clipboard">
                  <span class="e-icons e-copy"></span>
                </button>
              </div>
              <div id="dialogCardContentArea" class="e-card-content extract-card-content"></div>
            </div>
          </div>
        </ejs-dialog>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard.</p>
    </div>
    <div id="description">
      <p>The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates extracting text from the entire PDF document, a specific page, or a bounded area drawn with a rectangle annotation, and copying or downloading the extracted text.</p>
      
      <p><strong>Key Features</strong></p>
        <ul>
            <li>Extract text from the entire PDF document using <code>extractText</code></li>
            <li>Extract text from a specific page or a custom selection of pages</li>
            <li>Extract text from a bounded area using a rectangle annotation and the Select Area toolbar button</li>
            <li>Multi-page text selection with a checkbox drop-down</li>
            <li>Copy extracted text to the clipboard</li>
            <li>Download the extracted text as a text file</li>
        </ul>

        <p><strong>Documentation Links</strong></p>
        <ul>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/how-to/extract-text-option">Text Extraction</a></li>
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

<style>
  /* Layout & toolbar */
  .content-wrapper { position: relative; }
  .e-pdf-toolbar, .e-pdf-toolbar .e-toolbar-items { border: none !important; background: transparent !important; box-shadow: none !important; }
  #container_wrapper, #container { width: 100%; }
  #container_wrapper { position: relative; }
  #pdfviewer { height: 640px; }
  #desktopToolbarContainer, #mobileToolbarContainer { margin-bottom: 0px; }
  /* Dialog */
  .extract-disabled { opacity: 0.4 !important; pointer-events: none !important; cursor: not-allowed !important; }
  .extract-container { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
  .extract-card, .extract-card-header { display: flex; }
  .extract-card { flex-direction: column; }
  .extract-card-header { flex-shrink: 0; }
  .extract-card-header, .extract-card .e-card-header { justify-content: flex-start !important; align-items: center !important; }
  .extract-card .e-card-header-caption, .extract-card .e-card-header-title, .extract-card-title { text-align: left !important; }
  .extract-card-title { flex: 1; }
  .extract-copy-btn { margin-left: auto; background: transparent; border: none; outline: none; box-shadow: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .extract-copy-btn:hover, .extract-copy-btn:focus, .extract-copy-btn:active { background: transparent; border: none; outline: none; box-shadow: none; }
  .extract-card-content, #dialogCardContentArea { height: 280px; max-height: 280px; flex: 1; min-height: 0; }
  #dialogCardContentArea { overflow-y: auto !important; overflow-x: hidden; white-space: pre-wrap; }
  /* Page selector */
  .page-selector-wrap { flex: 0 0 200px; width: 200px; }
  #directExtractionOptions { display: flex; align-items: center; gap: 12px; }
  #directExtractionOptions .e-multiselect, #directExtractionOptions .e-control-wrapper, #directExtractionOptions .e-input-group { width: 200px !important; }
  #extractionStatusText { white-space: nowrap; font-size: 13px; opacity: 0.7; }
  /* Icons */
  .e-frame-custom::before, .e-extract-page::before { font-family: 'e-icons' !important; font-style: normal; font-weight: normal; display: inline-block; }
  .e-frame-custom::before { content: "\e8a9"; }
  .e-extract-page::before { content: "\e95a"; }
  /* Docs */
  #action-description, #description { margin-top: 10px; }
  #action-description { border: none; background: transparent; color: inherit; padding: 0; margin: 10px 0; }
  #description ul { margin: 8px 0; padding-left: 20px; }
  #description li { margin-bottom: 6px; }
  #description a { color: #3b82f6; text-decoration: none; }
  #description a:hover { text-decoration: underline; }
  @media (max-width: 768px) { #extractTextDialog .e-dlg-content { padding: 12px; } }
</style>

<script>
import {
  PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView,
  Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, ExtractTextOption
} from '@syncfusion/ej2-vue-pdfviewer';
import { ToolbarComponent, ItemDirective, ItemsDirective } from '@syncfusion/ej2-vue-navigations';
import { DialogComponent } from '@syncfusion/ej2-vue-popups';
import { MultiSelectComponent } from '@syncfusion/ej2-vue-dropdowns';
import { Browser } from '@syncfusion/ej2-base';
import { SplitButtonComponent } from '@syncfusion/ej2-vue-splitbuttons';

export default {
  name: 'PdfTextExtractor',
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
    'ejs-toolbar': ToolbarComponent,
    'e-item': ItemDirective,
    'e-items': ItemsDirective,
    'ejs-dialog': DialogComponent,
    'ejs-multiselect': MultiSelectComponent,
    'ejs-splitbutton': SplitButtonComponent
  },
  data: function () {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
      rectangleSettings: { author: 'Guest', fillColor: 'transparent', strokeColor: '#0078D4', thickness: 2, opacity: 1 },
      pageSelectorFields: { text: 'text', value: 'value' },
      pageOptions: [{ text: 'Current page', value: 'current' }],
      dialogWidth: '560px',
      dialogButtons: [
        { buttonModel: { content: 'Cancel', cssClass: 'e-outline' }, click: () => this.closeDialog() },
        { buttonModel: { content: 'Extract', isPrimary: true }, click: () => this.handleExtractClick() }
      ],
      uiStrings: {
        selectArea: 'Select Area', extractSelectedText: 'Extract selected text', extractText: 'Extract Text',
        previousPage: 'Previous Page', nextPage: 'Next Page', zoomIn: 'Zoom In', zoomOut: 'Zoom Out',
        textSelection: 'Text Selection', pan: 'Pan', print: 'Print', cancel: 'Cancel', extract: 'Extract',
        copy: 'Copy to clipboard', copied: 'Copied!', currentPage: 'Current page', noPage: 'No page',
        allPages: 'All pages', noPageSelected: 'No page selected', noTextSelected: 'No text selected'
      },
      selectAreaItems: [{ text: 'Extract selected text', iconCss: 'e-icons e-extract-page', id: 'extractSelectedText' }]
    };
  },
  provide: {
    PdfViewer: [
      Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print,
      TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer
    ]
  },
  mounted() {
    this.extractionMode = 'direct';
    this.pageTexts = [];
    this.totalPages = 0;
    this.isLoading = false;
    this.copySuccess = false;
    this.runtimeRectangles = [];
    this.selectedArea = null;
    this.isMobile = Browser.isDevice || window.innerWidth <= 768;
    this._resizeBound = this.updateToolbarVisibility.bind(this);
    this.$nextTick(() => {
      this.updateToolbarVisibility();
      window.addEventListener('resize', this._resizeBound);
    });
  },
  beforeDestroy: function () {
    window.removeEventListener('resize', this._resizeBound);
    if (this._observer) this._observer.disconnect();
  },
  methods: {
    /* Viewer reference helpers */
    getViewer: function () { return this.$refs.pdfviewer ? this.$refs.pdfviewer.ej2Instances : null; },
    getDialog: function () { return this.$refs.extractDialog ? this.$refs.extractDialog.ej2Instances : null; },
    getPageSelector: function () { return this.$refs.pageSelector ? this.$refs.pageSelector.ej2Instances : null; },
    /* File loading */
    onFileSelected: function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var self = this, reader = new FileReader();
      reader.onload = function (ev) {
        var viewer = self.getViewer();
        if (!viewer) return;
        self.runtimeRectangles = [];
        self.selectedArea = null;
        viewer.load(ev.target.result, null);
        viewer.fileName = file.name;
        viewer.downloadFileName = file.name;
      };
      reader.readAsDataURL(file);
    },
    /* Toolbar actions */
    onFileOpenClick: function () { var fu = document.getElementById('fileUpload'); if (fu) fu.click(); },
    onSaveClick: function () { var viewer = this.getViewer(); if (viewer) viewer.download(); },
    onPrintClick: function () { var viewer = this.getViewer(); if (viewer && viewer.print) viewer.print.print(); },
    onPreviousPageClick: function () { var viewer = this.getViewer(); if (viewer && viewer.navigation) viewer.navigation.goToPreviousPage(); },
    onNextPageClick: function () { var viewer = this.getViewer(); if (viewer && viewer.navigation) viewer.navigation.goToNextPage(); },
    onZoomInClick: function () { var viewer = this.getViewer(); if (viewer && viewer.magnification) viewer.magnification.zoomIn(); },
    onZoomOutClick: function () { var viewer = this.getViewer(); if (viewer && viewer.magnification) viewer.magnification.zoomOut(); },
    onTextSelectionClick: function () {
      var selectedItem = document.getElementById(this.isMobile ? 'mobileSelection' : 'text_selection_tool');
      var panTool = document.getElementById(this.isMobile ? 'mobilePan' : 'pan_tool');
      if (selectedItem) selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
      if (panTool) panTool.classList.remove('e-pv-select');
      var viewer = this.getViewer();
      if (viewer) viewer.interactionMode = 'TextSelection';
    },
    onPanClick: function () {
      var selectedItem = document.getElementById('pan_tool');
      var selectTool = document.getElementById('text_selection_tool');
      if (selectedItem) selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
      if (selectTool) selectTool.classList.remove('e-pv-select');
      var viewer = this.getViewer();
      if (viewer) viewer.interactionMode = 'Pan';
    },
    onExtractTextClick: function () { this.onExtractPageText(); },
    onSelectAreaClick: function () { this.handleSelectArea(); },
    onSelectAreaItemSelect: function (args) {
      if (!args || !args.item || args.item.id !== 'extractSelectedText') return;
      var viewer = this.getViewer();
      if (!viewer) return;
      var hasRectangleAnnotation = (viewer.annotationCollection || []).some(function (a) {
        return a && (a.shapeAnnotationType === 'Square' || a.shapeAnnotationType === 'Rectangle');
      });
      if (!hasRectangleAnnotation) return;
      this.onExtractSelectedAreaText();
    },
    /* Toolbar fallback handlers (when :click isn't fired for SplitButton template items) */
    handleDesktopToolbarClick: function (args) {
      var map = {
        file_Open: this.onFileOpenClick, save: this.onSaveClick, previous_page: this.onPreviousPageClick,
        next_page: this.onNextPageClick, zoom_in: this.onZoomInClick, zoom_out: this.onZoomOutClick,
        text_selection_tool: this.onTextSelectionClick, pan_tool: this.onPanClick,
        extractText: this.onExtractTextClick, print: this.onPrintClick
      };
      var fn = map[args && args.item && args.item.id];
      if (fn) fn.call(this);
    },
    handleMobileToolbarClick: function (args) {
      var map = {
        mobilePreviousPage: this.onPreviousPageClick, mobileNextPage: this.onNextPageClick,
        mobileZoomIn: this.onZoomInClick, mobileZoomOut: this.onZoomOutClick,
        mobileSelection: this.onTextSelectionClick, mobilePan: this.onPanClick,
        mobileExtractText: this.onExtractTextClick, mobilePrint: this.onPrintClick
      };
      var fn = map[args && args.item && args.item.id];
      if (fn) fn.call(this);
    },
    updateToolbarVisibility() {
      this.isMobile = Browser.isDevice || window.innerWidth <= 768;
      var desktopEl = document.getElementById('desktopToolbarContainer');
      var mobileEl = document.getElementById('mobileToolbarContainer');
      if (desktopEl) desktopEl.style.display = this.isMobile ? 'none' : '';
      if (mobileEl) mobileEl.style.display = this.isMobile ? '' : 'none';
      this.dialogWidth = this.isMobile ? '95%' : '560px';
      var dialog = this.getDialog();
      if (dialog) { dialog.width = this.dialogWidth; dialog.dataBind(); }
    },
    handleSelectArea() { var viewer = this.getViewer(); if (viewer) viewer.annotation.setAnnotationMode('Rectangle'); },

    /* ---------- Viewer events ---------- */
    onAnnotationAdd: function (args) {
      if (args.annotationType !== 'Rectangle') return;
      this.runtimeRectangles.push({ pageIndex: args.pageIndex, bounds: args.bounds || args.annotationBound, annotation: args.annotation });
      if (args.annotationSettings) { args.annotationSettings.strokeColor = '#0078D4'; args.annotationSettings.fillColor = 'transparent'; args.annotationSettings.thickness = 2; }
      if (args.annotation) { args.annotation.strokeColor = '#0078D4'; args.annotation.fillColor = 'transparent'; args.annotation.thickness = 2; }
      var bounds = null;
      if (args.annotationBound) {
        bounds = {
          x: args.annotationBound.left != null ? args.annotationBound.left : (args.annotationBound.x || 0),
          y: args.annotationBound.top != null ? args.annotationBound.top : (args.annotationBound.y || 0),
          width: args.annotationBound.width || 0,
          height: args.annotationBound.height || 0
        };
      } else if (args.bounds) {
        bounds = { x: args.bounds.x || 0, y: args.bounds.y || 0, width: args.bounds.width || 0, height: args.bounds.height || 0 };
      }
      if (bounds) {
        this.selectedArea = bounds;
        var viewer = this.getViewer();
        if (viewer && viewer.annotation && typeof viewer.annotation.setAnnotationMode === 'function') {
          viewer.annotation.setAnnotationMode('None');
        }
      }
    },
    onDocumentLoad: function () {
      var viewer = this.getViewer();
      if (!viewer) return;
      this.updatePageNavigation();
      this.$nextTick(() => this.onTextSelectionClick());
      this.totalPages = viewer.pageCount || 0;
      this.refreshPageOptions();
      this.runtimeRectangles = [];
      this.selectedArea = null;
    },
    onPageChange: function () {
      this.updatePageNavigation();
      this.refreshPageOptions();
    },
    onZoomChange: function (args) {
      var zoomInEl = document.getElementById('zoom_in');
      var zoomOutEl = document.getElementById('zoom_out');
      var zoomInParent = zoomInEl ? zoomInEl.parentElement : null;
      var zoomOutParent = zoomOutEl ? zoomOutEl.parentElement : null;
      if (!zoomInParent || !zoomOutParent) return;
      var tb = this.$refs.desktopToolbar ? this.$refs.desktopToolbar.ej2Instances : null;
      if (!tb || typeof tb.enableItems !== 'function') return;
      if (args && args.zoomValue === 10) {
        tb.enableItems(zoomInParent, true);
        tb.enableItems(zoomOutParent, false);
      } else if (args && args.zoomValue === 400) {
        tb.enableItems(zoomInParent, false);
        tb.enableItems(zoomOutParent, true);
      } else {
        tb.enableItems(zoomInParent, true);
        tb.enableItems(zoomOutParent, true);
      }
    },
    updatePageNavigation: function () {
      var viewer = this.getViewer();
      if (!viewer) return;
      var previousPageEl = document.getElementById('previous_page');
      var nextPageEl = document.getElementById('next_page');
      var previousPageParent = previousPageEl ? previousPageEl.parentElement : null;
      var nextPageParent = nextPageEl ? nextPageEl.parentElement : null;
      if (!previousPageParent || !nextPageParent) return;
      var tb = this.$refs.desktopToolbar ? this.$refs.desktopToolbar.ej2Instances : null;
      if (!tb || typeof tb.enableItems !== 'function') return;
      if (viewer.currentPageNumber === 1) {
        tb.enableItems(previousPageParent, false);
        tb.enableItems(nextPageParent, true);
      } else if (viewer.currentPageNumber === viewer.pageCount) {
        tb.enableItems(previousPageParent, true);
        tb.enableItems(nextPageParent, false);
      } else {
        tb.enableItems(previousPageParent, true);
        tb.enableItems(nextPageParent, true);
      }
    },

    /* ---------- Text extraction ---------- */
    getPageText: function (result) {
      if (result && result.pageText) return result.pageText;
      if (result && Array.isArray(result.textData)) return result.textData.map(function (item) { return item.text || ''; }).join('\n');
      if (typeof result === 'string') return result;
      return '';
    },
    buildTextFromBounds: function (items, spaceItems) {
      spaceItems = spaceItems || [];
      var self = this;
      var lines = [], currentLine = '', previousY = null, previousHeight = null, previousBounds = null;
      var punctuationRegex = /^[.,;:!?)\]}]/;
      var hasExplicitSpaceBetween = function (prev, curr) {
        var previousRight = prev.x + prev.width;
        var previousBottom = prev.y + prev.height;
        for (var s = 0; s < spaceItems.length; s++) {
          var sb = self.getBounds(spaceItems[s].bounds || spaceItems[s].Bounds);
          var lineBottom = (previousBottom + (curr.y + curr.height)) / 2;
          var verticalTolerance = Math.max(prev.height, curr.height, 4) * 0.5;
          var belongsToSameLine = Math.abs(sb.y - lineBottom) <= verticalTolerance;
          var liesBetweenCharacters = sb.x >= previousRight - 1 && (sb.x + sb.width) <= curr.x + 1;
          if (belongsToSameLine && liesBetweenCharacters) return true;
        }
        return false;
      };
      items.forEach(function (item) {
        var text = item.text || item.Text || '';
        var itemBounds = self.getBounds(item.bounds || item.Bounds);
        if (!text.trim()) return;
        var refHeight = previousHeight != null ? previousHeight : itemBounds.height;
        var lineTolerance = Math.max(itemBounds.height, refHeight) * 0.45;
        var isNewLine = previousY !== null && Math.abs(itemBounds.y - previousY) > lineTolerance;
        if (isNewLine) {
          if (currentLine.trim()) lines.push(currentLine.trim());
          currentLine = '';
          previousBounds = null;
        }
        if (previousBounds && currentLine) {
          var previousRight = previousBounds.x + previousBounds.width;
          var gap = itemBounds.x - previousRight;
          var explicitSpace = hasExplicitSpaceBetween(previousBounds, itemBounds);
          if (explicitSpace && !punctuationRegex.test(text) && !currentLine.endsWith(' ')) {
            currentLine += ' ';
          } else if (!explicitSpace) {
            var averageHeight = (previousBounds.height + itemBounds.height) / 2;
            var fallbackWordGap = averageHeight * 0.55;
            if (gap > fallbackWordGap && !punctuationRegex.test(text) && !currentLine.endsWith(' ')) {
              currentLine += ' ';
            }
          }
        }
        currentLine += text.trim();
        previousBounds = itemBounds;
        previousY = itemBounds.y;
        previousHeight = itemBounds.height;
      });
      if (currentLine.trim()) lines.push(currentLine.trim());
      return lines.join('\n').replace(/\s+([.,;:!?])/g, '$1').trim();
    },
    performExtraction: function (pagesToExtract) {
      var self = this;
      self.isLoading = true;
      self.pageTexts = [];
      self.renderDialogBody();
      var pagesToProcess = Array.from(pagesToExtract).sort(function (a, b) { return a - b; });
      // '0' is sentinel for the current page
      if (pagesToProcess.indexOf(0) !== -1) {
        var seen = new Set(), viewer = self.getViewer();
        seen.add((viewer && viewer.currentPageNumber) || 1);
        pagesToProcess.forEach(function (p) { if (p !== 0) seen.add(p); });
        pagesToProcess = Array.from(seen).sort(function (a, b) { return a - b; });
      }
      var collected = [];
      (async function () {
        for (var i = 0; i < pagesToProcess.length; i++) {
          var pageNum = pagesToProcess[i], pageIndex = pageNum - 1;
          try {
            var viewerInst = self.getViewer(), extractedText = '';
            if (viewerInst && typeof viewerInst.extractText === 'function') {
              var result = await viewerInst.extractText(pageIndex, pageIndex, ExtractTextOption.TextOnly);
              extractedText = self.getPageText(result);
            }
            collected.push({ page: pageNum, text: (extractedText || '').trim() || '[No text found]' });
          } catch (e) { collected.push({ page: pageNum, text: '[Error extracting page]' }); }
          self.pageTexts = collected.slice();
          self.renderDialogBody();
        }
        self.pageTexts = collected;
        self.isLoading = false;
        self.renderDialogBody();
      })();
    },
    onExtractPageText: function () {
      var self = this;
      this.extractionMode = 'direct';
      var viewer = this.getViewer();
      this.totalPages = (viewer && viewer.pageCount) || 0;
      this.performExtraction(new Set([0]));
      setTimeout(function () {
        var dialog = self.getDialog();
        if (dialog) dialog.show();
        setTimeout(function () {
          var sel = self.getPageSelector();
          if (sel) { sel.value = ['current']; sel.dataBind(); }
        }, 100);
      }, 50);
    },
    onExtractSelectedAreaText: function () {
      var self = this;
      this.extractionMode = 'bounded';
      this.isLoading = true;
      this.renderDialogBody();
      var dialog = this.getDialog();
      if (dialog) dialog.show();
      var viewer = self.getViewer();
      var rectangles = (viewer && viewer.annotationCollection) || [];
      rectangles = rectangles.filter(function (a) {
        return a && (a.shapeAnnotationType === 'Square' || a.subject === 'Rectangle');
      });
      if (!rectangles.length) { self.pageTexts = []; self.isLoading = false; self.renderDialogBody(); return; }
      (async function () {
        var collected = [];
        try {
          for (var i = 0; i < rectangles.length; i++) {
            var rect = rectangles[i];
            var annotationBounds = rect.bounds || (rect.annotation && rect.annotation.bounds) || (rect.annotation && rect.annotation.wrapper && rect.annotation.wrapper.bounds);
            var bounds = self.getBounds(annotationBounds);
            var pageIndex = (typeof rect.pageIndex === 'number') ? rect.pageIndex : ((typeof rect.pageNumber === 'number') ? rect.pageNumber - 1 : 0);
            try {
              var viewerInst = self.getViewer();
              var result = (viewerInst && typeof viewerInst.extractText === 'function')
                ? await viewerInst.extractText(rect.pageNumber, rect.pageNumber, ExtractTextOption.TextAndBounds)
                : null;
              var items = (result && result.textData) || [];
              var bx = bounds.x, by = bounds.y, bw = bounds.width, bh = bounds.height;
              var selectedItems = items.filter(function (item) {
                var t = item.text || item.Text || '';
                if (t === '\r' || t === '\n' || t === '\r\n') return false;
                var ib = self.getBounds(item.bounds || item.Bounds);
                var centerX = ib.x + (ib.width / 2);
                var centerY = ib.y + (ib.height / 2);
                return ( centerX >= bx && centerX <= bx + bw && centerY >= by && centerY <= by + bh);
              });
              var spaceItems = selectedItems.filter(function (item) { return (item.text || item.Text || '') === ' '; });
              var filteredItems = selectedItems
                .filter(function (item) { return (item.text || item.Text || '').trim() !== ''; })
                .sort(function (a, b) {
                  var A = self.getBounds(a.bounds || a.Bounds);
                  var B = self.getBounds(b.bounds || b.Bounds);
                  var tolerance = Math.max(A.height, B.height) * 0.45;
                  return Math.abs(A.y - B.y) > tolerance ? A.y - B.y : A.x - B.x;
                });
              var rectText = self.buildTextFromBounds(filteredItems, spaceItems)
                .replace(/\n/g, ' ')
                .replace(/\s+/g, ' ')
                .replace(/[.,]/g, '')
                .replace(/\s+([.,;:!?])/g, '$1')
                .trim();
              if (rectText) collected.push({ page: pageIndex + 1, text: rectText });
            } catch (e) { /* ignore individual rectangle failure */ }
            self.pageTexts = collected.slice();
            self.renderDialogBody();
          }
          self.pageTexts = collected;
          self.renderDialogBody();
        } finally {
          self.isLoading = false;
          self.renderDialogBody();
        }
      })();
    },
    refreshPageOptions: function () {
      var viewer = this.getViewer();
      var currentPage = (viewer && viewer.currentPageNumber) || 1;
      this.pageOptions = [{ text: this.uiStrings.currentPage, value: 'current' }]
        .concat(Array.from({ length: this.totalPages }, function (_, i) { return i + 1; })
          .filter(function (pageNumber) { return pageNumber !== currentPage; })
          .map(function (pageNumber) { return { text: String(pageNumber), value: String(pageNumber) }; }));
      var pageSelector = this.getPageSelector();
      if (pageSelector) { pageSelector.dataSource = this.pageOptions; pageSelector.dataBind(); }
    },
    handlePageSelection: function (args) {
      var values = (args && args.value) || [];
      if (values.length === 0) { this.pageTexts = []; this.renderDialogBody(); return; }
      if (values.indexOf('current') !== -1 && values.length === 1) { this.performExtraction(new Set([0])); return; }
      var selectedSet = new Set();
      values.forEach(function (v) {
        if (v === 'current') { selectedSet.add(0); return; }
        var p = parseInt(v, 10);
        if (!isNaN(p)) selectedSet.add(p);
      });
      if (selectedSet.size === 0) { this.pageTexts = []; this.renderDialogBody(); return; }
      this.performExtraction(selectedSet);
    },

    /* ---------- Helpers ---------- */
    getBounds: function (b) {
      if (!b) return { x: 0, y: 0, width: 0, height: 0 };
      return {
        x: (b.x != null ? b.x : b.X != null ? b.X : b.left != null ? b.left : b.Left) || 0,
        y: (b.y != null ? b.y : b.Y != null ? b.Y : b.top != null ? b.top : b.Top) || 0,
        width: (b.width != null ? b.width : b.Width) || 0,
        height: (b.height != null ? b.height : b.Height) || 0
      };
    },
    buildAllPagesText: function () {
      if (!this.pageTexts || this.pageTexts.length === 0) return '';
      return this.pageTexts.map(function (p) { return (p.text || '').trim(); }).filter(Boolean).join('\n');
    },
    escapeHtml: function (str) { return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },
    selectedValues: function () { var sel = this.getPageSelector(); return (sel && sel.value) || []; },
    getStatusLine: function () {
      var sv = this.selectedValues();
      if (!sv.length) return 'No page selected';
      if (sv.indexOf('current') !== -1 && sv.length === 1) return 'Current page selected';
      var numericPages = sv.filter(function (x) { return x !== 'current'; }).length;
      var selectedPageCount = numericPages + (sv.indexOf('current') !== -1 ? 1 : 0);
      if (selectedPageCount === this.totalPages) return 'All pages selected';
      return selectedPageCount + ' of ' + this.totalPages + ' pages selected';
    },
    renderDialogBody: function () {
      var self = this;
      this.$nextTick(function () {
        var headerTitle = document.getElementById('cardHeaderTitle');
        var contentArea = document.getElementById('dialogCardContentArea');
        if (!headerTitle || !contentArea) return;
        if (self.extractionMode === 'bounded') headerTitle.textContent = self.uiStrings.selectArea;
        else if (self.pageTexts.length === 0) headerTitle.textContent = self.uiStrings.noPage;
        else {
          var sv = self.selectedValues();
          if (sv.indexOf('current') !== -1 && sv.length === 1) headerTitle.textContent = self.uiStrings.currentPage;
          else if (self.pageTexts.length === self.totalPages) headerTitle.textContent = self.totalPages + ' ' + self.uiStrings.allPages;
          else headerTitle.textContent = self.pageTexts.length + ' ' + self.uiStrings.allPages;
        }
        var statusEl = document.getElementById('extractionStatusText');
        if (statusEl && self.extractionMode === 'direct') statusEl.textContent = self.getStatusLine();
        var directOptions = document.getElementById('directExtractionOptions');
        if (directOptions) directOptions.style.display = self.extractionMode === 'direct' ? '' : 'none';
        if (self.isLoading && self.pageTexts.length === 0) {
          contentArea.innerHTML = '<span style="color:#aaa;font-style:italic;opacity:0.7;">' + self.uiStrings.extractText + '…</span>';
        } else if (!self.isLoading && self.pageTexts.length === 0) {
          contentArea.innerHTML = '<span style="color:#aaa;font-style:italic;opacity:0.7;">' +
            (self.extractionMode === 'bounded' ? self.uiStrings.noTextSelected : self.uiStrings.noPageSelected) + '</span>';
        } else if (self.extractionMode === 'direct') {
          contentArea.innerHTML = self.pageTexts.map(function (pt) {
            return '<div style="margin-bottom:18px;"><div style="font-weight:700;margin-bottom:6px;">Page ' +
              pt.page + '</div><div>' + self.escapeHtml(pt.text) + '</div></div>';
          }).join('');
        } else contentArea.textContent = self.buildAllPagesText();
        var hasText = self.pageTexts.some(function (item) { return item.text && item.text.trim().length > 0; });
        var extractBtn = document.querySelector('#extractTextDialog .e-footer-content button:last-child');
        if (extractBtn) {
          if (!hasText || self.isLoading) { extractBtn.classList.add('extract-disabled'); extractBtn.disabled = true; }
          else { extractBtn.classList.remove('extract-disabled'); extractBtn.disabled = false; }
        }
      });
    },
    fallbackCopyToClipboard: function (text) {
      try {
        var textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;z-index:-1;';
        document.body.appendChild(textArea);
        textArea.focus(); textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        this.setCopySuccess(true);
        setTimeout(() => { this.setCopySuccess(false); }, 2000);
      } catch (err) { /* ignore clipboard errors */ }
    },
    copyToClipboard: function (text) {
      if (!text || !text.trim()) return;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => { this.setCopySuccess(true); setTimeout(() => { this.setCopySuccess(false); }, 2000); }).catch(() => { this.fallbackCopyToClipboard(text); });
      } else this.fallbackCopyToClipboard(text);
    },
    setCopySuccess: function (flag) {
      this.copySuccess = flag;
      var btn = document.getElementById('dialogClipboardCopyBtn');
      if (!btn) return;
      btn.title = this.copySuccess ? this.uiStrings.copied : this.uiStrings.copy;
      var icon = btn.querySelector('.e-icons');
      if (icon) {
        icon.classList.remove(this.copySuccess ? 'e-copy' : 'e-check');
        icon.classList.add(this.copySuccess ? 'e-check' : 'e-copy');
      }
    },
    handleCopyClick: function () { var text = this.buildAllPagesText(); if (text && text.trim()) this.copyToClipboard(text); },
    handleExtractClick: function () {
      var text = this.buildAllPagesText();
      if (text && text.trim() && text.indexOf('[No text found]') === -1) {
        try {
          var el = document.createElement('a');
          el.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
          el.download = 'extracted-text-' + Date.now() + '.txt';
          document.body.appendChild(el);
          el.click();
          document.body.removeChild(el);
          URL.revokeObjectURL(el.href);
        } catch (err) { /* ignore download errors */ }
      }
      this.closeDialog();
    },
    closeDialog: function () {
      try { var dialog = this.getDialog(); if (dialog) dialog.hide(); } catch (e) { /* noop */ }
      this.pageTexts = []; this.copySuccess = false; this.extractionMode = 'direct';
      var sel = this.getPageSelector();
      if (sel) { sel.value = ['current']; sel.dataBind(); }
    }
  }
};
</script>
