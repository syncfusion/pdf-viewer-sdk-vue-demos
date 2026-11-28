<template>
  <div>
    <div class="control-section pdf-navigation">
      <div class="pdf-navigation-layout">
        <div class="pdf-navigation-viewer">
          <ejs-toolbar id="pdfNavigationToolbar" ref="toolbar" cssClass="e-pv-toolbar" :clicked="toolbarClick">
            <e-items>
              <e-item id="open_option" prefixIcon="e-icons e-folder" tooltipText="Open"></e-item>
              <e-item type="Separator"></e-item>
              <e-item id="first_page" prefixIcon="e-icons e-first-page" tooltipText="First Page"></e-item>
              <e-item id="previous_page" prefixIcon="e-icons e-chevron-left" tooltipText="Previous Page"></e-item>
              <e-item id="next_page" prefixIcon="e-icons e-chevron-right" tooltipText="Next Page"></e-item>
              <e-item id="last_page" prefixIcon="e-icons e-last-page" tooltipText="Last Page"></e-item>
              <e-item type="Separator"></e-item>
              <e-item :template="'pageInputTemplate'" type="Input" tooltipText="Page Number">
                <template v-slot:pageInputTemplate>
                  <input id="currentPage" class="e-pv-current-page-number" type="text" @keypress="pageInputKeypress" />
                </template>
              </e-item>
              <e-item :template="'pageCountTemplate'" tooltipText="Page Count">
                <template v-slot:pageCountTemplate>
                  <span class="pdf-navigation-page-count">of {{ pageCount }}</span>
                </template>
              </e-item>
              <e-item type="Separator"></e-item>
              <e-item id="zoom_out" prefixIcon="e-icons e-circle-remove" tooltipText="Zoom Out"></e-item>
              <e-item id="zoom_in" prefixIcon="e-icons e-circle-add" tooltipText="Zoom In"></e-item>
              <e-item id="fit_page" prefixIcon="e-icons e-pv-fit-page-icon" tooltipText="Fit Page"></e-item>
              <e-item type="Separator"></e-item>
              <e-item id="selection_tool" prefixIcon="e-icons e-mouse-pointer" tooltipText="Selection"></e-item>
              <e-item id="pan_tool" prefixIcon="e-icons e-pan" tooltipText="Pan"></e-item>
              <e-item id="text_search" prefixIcon="e-icons e-search" tooltipText="Search" align="Right"></e-item>
            </e-items>
          </ejs-toolbar>

          <div v-show="searchVisible" id="textSearchToolbar">
            <div class="e-pv-search-bar pdf-navigation-search">
              <div class="e-pv-search-bar-elements pdf-navigation-search-elements">
                <div class="e-input-group e-pv-search-input" id="pv_search_input_container">
                <input
                  id="pv_search_input"
                  class="e-input"
                  type="text"
                  placeholder="Find in document"
                  @input="searchInput"
                  @keypress="searchKeypress"
                />
                  <span class="e-input-group-icon e-input-search-group-icon e-icons e-search" id="pv_search_box_icon" role="button" tabindex="0" aria-label="Search" @click="searchClickHandler"></span>
                </div>
                <button id="pv_prev_occurrence" class="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left" type="button" title="Previous occurrence" aria-label="Previous occurrence" :disabled="!searchActive" @click="searchPrevious">
                  <span class="e-pv-icon-search e-pv-prev-search-icon"></span>
                </button>
                <button id="pv_next_occurrence" class="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right" type="button" title="Next occurrence" aria-label="Next occurrence" :disabled="!searchActive" @click="searchNext">
                  <span class="e-pv-icon-search e-pv-next-search-icon"></span>
                </button>
              </div>
              <div class="e-pv-match-case-container pdf-navigation-match-case">
                <label for="pv_match_case">
                  <input v-model="matchCase" id="pv_match_case" type="checkbox" @change="matchCaseChanged" />
                  <span class="e-ripple-container" data-ripple="true"></span>
                  <span class="e-icons e-frame"></span>
                  <span class="e-label">Match case</span>
                </label>
              </div>
            </div>
          </div>

          <ejs-pdfviewer
            id="pdfNavigationViewer"
            ref="pdfviewer"
            :documentPath="documentPath"
            :resourceUrl="resourceUrl"
            :enableToolbar="false"
            :enableNavigationToolbar="false"
            :enableAnnotationToolbar="false"
            :enableCommentPanel="false"
            style="height: 100%; display: block"
            :documentLoad="documentLoad"
            :pageChange="pageChange"
            :zoomChange="zoomChange"
          ></ejs-pdfviewer>
          <input id="pdfNavigationFileUpload" type="file" accept=".pdf" hidden @change="openFile" />
        </div>

        <aside class="pdf-navigation-bookmarks">
          <div class="pdf-navigation-bookmarks-header">Bookmarks</div>
          <div v-if="bookmarks.length" class="pdf-navigation-bookmarks-content">
            <div class="pdf-navigation-bookmarks-count">Total Bookmarks: <strong>{{ bookmarks.length }}</strong></div>
            <div class="pdf-navigation-bookmarks-list">
              <button
                v-for="bookmark in bookmarks"
                :key="bookmark.id"
                :class="['bookmarks-list-item', { 'bookmarks-list-item-selected': selectedBookmarkId === bookmark.id }]"
                type="button"
                @click="handleBookmarkSelect(bookmark)"
              >
                <span class="e-list-item-header" :style="{ paddingLeft: `${bookmark.depth * 16}px` }">Page {{ bookmark.pageIndex + 1 }}</span>
                <span class="e-list-content" :style="{ paddingLeft: `${bookmark.depth * 16}px` }">{{ bookmark.title }}</span>
              </button>
            </div>
          </div>
          <div v-else class="pdf-navigation-empty">
            <p>No bookmarks found</p>
            <span>This PDF does not contain any navigable bookmarks.</span>
          </div>
        </aside>
      </div>
    </div>

    <div id="action-description">
      <p>
        This sample demonstrates programmatic PDF navigation with a custom toolbar,
        bookmark navigation, text search, page navigation, and zoom controls.
      </p>
    </div>

    <div id="description">
      <p>This sample demonstrates programmatic PDF navigation capabilities of the PDF Viewer component with a custom toolbar implementation. It covers programmatic bookmark retrieval and navigation, page navigation, text search, magnification, and text interaction modes.</p>
      
      <p><strong>Key Features</strong></p>
      <ul>
        <li>Retrieve bookmarks programmatically using <code>viewer.bookmark.getBookmarks()</code> and render them in a custom side panel</li>
        <li>Navigate to a bookmark destination on click using <code>viewer.bookmark.goToBookmark</code></li>
        <li>Programmatic page navigation: first, previous, next, last, and jump-to-page via the navigation module</li>
        <li>Programmatic text search with <code>viewer.textSearch.searchText</code>, including next, previous, and cancel</li>
        <li>Programmatic magnification: zoom in, zoom out, and fit-to-page via the <code>magnification</code> module</li>
        <li>Switch interaction modes between Text Selection and Pan using <code>viewer.interactionMode</code></li>
        <li>Open custom PDF files via a programmatically created file input</li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
      <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/interactive-pdf-navigation/bookmark">Bookmark Navigation</a></li>
      <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/magnification">Magnification</a></li>
      <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/text-search/text-search-features">Text Search Navigation</a></li>
      <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/interactive-pdf-navigation/page">Page Navigation</a></li>
      </ul>

      <p><strong>More Resources</strong></p>
        <ul>
            <li><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
            <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/vue-pdf-viewer">Vue PDF Viewer Overview</a></li>
        </ul>
    </div>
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
  FormDesigner
} from '@syncfusion/ej2-vue-pdfviewer';
import { ToolbarComponent, ItemsDirective, ItemDirective } from '@syncfusion/ej2-vue-navigations';

function normalizeBookmarks(result) {
  if (!result) return [];
  if (typeof result === 'string') {
    try {
      result = JSON.parse(result);
    } catch (error) {
      return [];
    }
  }
  const bookmarkRoot = result.bookmarks || result.Bookmarks || result.bookMark || result.BookMark;
  const roots = bookmarkRoot && (bookmarkRoot.bookMark || bookmarkRoot.bookmark || bookmarkRoot.BookMark || bookmarkRoot)
    || (Array.isArray(result) ? result : []);
  const destinationRoot = result.bookmarksDestination || result.BookmarksDestination || {};
  const destinations = destinationRoot.bookMarkDestination || destinationRoot.bookmarkDestination
    || destinationRoot.BookMarkDestination || destinationRoot;
  const flattened = [];

  function visit(nodes, depth) {
    if (!Array.isArray(nodes)) return;
    nodes.forEach((node, index) => {
      const id = node.Id !== undefined ? node.Id : (node.id !== undefined ? node.id : (node.BookmarkId !== undefined ? node.BookmarkId : index));
      const destination = destinations[id] || destinations[Number(id)] || node.destination || node.Destination || {};
      const pageIndex = destination.PageIndex !== undefined ? destination.PageIndex : (destination.pageIndex !== undefined ? destination.pageIndex : (node.PageIndex !== undefined ? node.PageIndex : node.pageIndex));
      const y = destination.Y !== undefined ? destination.Y : (destination.y !== undefined ? destination.y : (node.Y !== undefined ? node.Y : (node.y || 0)));
      flattened.push({
        id: `${depth}-${id}-${flattened.length}`,
        title: node.Title || node.title || node.Text || node.text || `Bookmark ${flattened.length + 1}`,
        pageIndex: Number(pageIndex),
        y: Number(y),
        depth
      });
      visit(node.Child || node.child || node.Children || node.children, depth + 1);
    });
  }

  visit(roots, 0);
  return flattened.filter(bookmark => Number.isFinite(bookmark.pageIndex));
}

export default {
  name: 'PdfNavigation',
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
    'ejs-toolbar': ToolbarComponent,
    'e-items': ItemsDirective,
    'e-item': ItemDirective,
  },
  provide: {
    PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner]
  },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
      bookmarks: [],
      pageCount: 0,
      searchVisible: false,
      matchCase: false,
      prevMatchCase: false,
      searchTextValue: '',
      searchActive: false,
      bookmarkScrollPosition: 0,
      selectedBookmarkId: null
    };
  },
  methods: {
    getViewer() {
      return this.$refs.pdfviewer && this.$refs.pdfviewer.ej2Instances;
    },
    documentLoad() {
      const viewer = this.getViewer();
      if (!viewer) return;
      this.pageCount = viewer.pageCount;
      this.setPageInput(viewer.currentPageNumber);
      this.retrieveBookmarks(0);
      this.setToolSelection('selection_tool');
      this.updatePageButtons();
    },
    retrieveBookmarks(attempt) {
      const viewer = this.getViewer();
      if (!viewer || !viewer.bookmark || typeof viewer.bookmark.getBookmarks !== 'function') return;
      const result = viewer.bookmark.getBookmarks();
      Promise.resolve(result).then(bookmarks => {
        const normalized = normalizeBookmarks(bookmarks);
        if (normalized.length || attempt >= 4) {
          this.bookmarks = normalized;
          return;
        }
        window.setTimeout(() => this.retrieveBookmarks(attempt + 1), 300);
      });
    },
    pageChange() {
      const viewer = this.getViewer();
      if (viewer) {
        this.setPageInput(viewer.currentPageNumber);
        this.updatePageButtons();
      }
    },
    zoomChange(args) {
      const toolbar = this.$refs.toolbar && this.$refs.toolbar.ej2Instances;
      if (!toolbar) return;
      toolbar.enableItems(document.getElementById('zoom_in').parentElement, args.zoomValue < 400);
      toolbar.enableItems(document.getElementById('zoom_out').parentElement, args.zoomValue > 10);
    },
    updatePageButtons() {
      const viewer = this.getViewer();
      const toolbar = this.$refs.toolbar && this.$refs.toolbar.ej2Instances;
      if (!viewer || !toolbar) return;
      const first = document.getElementById('first_page').parentElement;
      const previous = document.getElementById('previous_page').parentElement;
      const next = document.getElementById('next_page').parentElement;
      const last = document.getElementById('last_page').parentElement;
      toolbar.enableItems(first, viewer.currentPageNumber > 1);
      toolbar.enableItems(previous, viewer.currentPageNumber > 1);
      toolbar.enableItems(next, viewer.currentPageNumber < viewer.pageCount);
      toolbar.enableItems(last, viewer.currentPageNumber < viewer.pageCount);
    },
    setPageInput(page) {
      const input = document.getElementById('currentPage');
      if (input) input.value = String(page);
    },
    pageInputKeypress(event) {
      if (event.key !== 'Enter') return;
      const viewer = this.getViewer();
      const page = Number(event.target.value);
      if (viewer && Number.isInteger(page) && page > 0 && page <= viewer.pageCount) viewer.navigation.goToPage(page);
      else if (viewer) this.setPageInput(viewer.currentPageNumber);
    },
    toolbarClick(args) {
      const id = args.item && args.item.id;
      if (id === 'open_option') {
        const fileInput = document.getElementById('pdfNavigationFileUpload');
        if (fileInput) fileInput.click();
        return;
      }
      const viewer = this.getViewer();
      if (!viewer) return;
      const actions = {
        first_page: () => viewer.navigation.goToFirstPage(),
        previous_page: () => viewer.navigation.goToPreviousPage(),
        next_page: () => viewer.navigation.goToNextPage(),
        last_page: () => viewer.navigation.goToLastPage(),
        zoom_in: () => viewer.magnification.zoomIn(),
        zoom_out: () => viewer.magnification.zoomOut(),
        fit_page: () => viewer.magnification.fitToPage(),
        selection_tool: () => {
          this.setToolSelection('selection_tool');
          viewer.interactionMode = 'TextSelection';
        },
        pan_tool: () => {
          this.setToolSelection('pan_tool');
          viewer.interactionMode = 'Pan';
        },
        text_search: () => this.toggleSearch(),
      };
      if (actions[id]) actions[id]();
    },
    toggleSearch() {
      this.searchVisible = !this.searchVisible;
      if (this.searchVisible) {
        this.$nextTick(() => {
          const input = document.getElementById('pv_search_input');
          if (input) input.focus();
        });
      } else {
        const input = document.getElementById('pv_search_input');
        if (input) input.value = '';
        const viewer = this.getViewer();
        if (viewer) {
          viewer.viewerBase.clearAllTextSearchOccurrences();
          viewer.textSearch.cancelTextSearch();
        }
        this.searchTextValue = '';
        this.searchActive = false;
      }
    },
    openFile(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = loadEvent => { this.documentPath = loadEvent.target.result; };
      reader.readAsDataURL(file);
    },
    handleBookmarkSelect(bookmark) {
      const viewer = this.getViewer();
      if (!viewer || !bookmark) return;
      this.selectedBookmarkId = bookmark.id;
      const bookmarkList = document.querySelector('.pdf-navigation-bookmarks-list');
      const bookmarkContainer = bookmarkList && bookmarkList.parentElement;
      if (bookmarkContainer) this.bookmarkScrollPosition = bookmarkContainer.scrollTop;
      viewer.bookmark.goToBookmark(bookmark.pageIndex, bookmark.y);
      window.setTimeout(() => {
        const list = document.querySelector('.pdf-navigation-bookmarks-list');
        const container = list && list.parentElement;
        if (container) container.scrollTop = this.bookmarkScrollPosition;
      }, 100);
    },
    setToolSelection(toolId) {
      const selectionTool = document.getElementById('selection_tool');
      const panTool = document.getElementById('pan_tool');
      if (selectionTool) {
        selectionTool.classList.toggle('e-pv-tbar-btn', toolId === 'selection_tool');
        selectionTool.classList.toggle('e-pv-select', toolId === 'selection_tool');
      }
      if (panTool) {
        panTool.classList.toggle('e-pv-tbar-btn', toolId === 'pan_tool');
        panTool.classList.toggle('e-pv-select', toolId === 'pan_tool');
      }
    },
    searchInput(event) {
      const viewer = this.getViewer();
      this.searchActive = false;
      if (viewer) viewer.viewerBase.clearAllTextSearchOccurrences();
      if (!event.target.value.trim()) {
        if (viewer) viewer.textSearch.cancelTextSearch();
        this.searchTextValue = '';
      }
    },
    searchText() {
      const input = document.getElementById('pv_search_input');
      const viewer = this.getViewer();
      if (!viewer || !input || !input.value.trim()) return;
      if (this.searchActive && this.searchTextValue === input.value && this.prevMatchCase === this.matchCase) {
        this.searchNext();
        return;
      }
      viewer.textSearch.cancelTextSearch();
      this.searchTextValue = input.value;
      this.prevMatchCase = this.matchCase;
      this.searchActive = true;
      viewer.textSearch.searchText(this.searchTextValue, this.matchCase);
    },
    searchKeypress(event) {
      if (event.key === 'Enter' && event.target.value.trim()) {
        this.searchText();
      }
    },
    searchClickHandler() {
      this.searchText();
    },
    matchCaseChanged() {
      if (this.searchActive) this.searchText();
    },
    searchNext() {
      const input = document.getElementById('pv_search_input');
      const viewer = this.getViewer();
      if (viewer && input && input.value.trim() && this.searchActive) viewer.textSearchModule.searchNext();
    },
    searchPrevious() {
      const input = document.getElementById('pv_search_input');
      const viewer = this.getViewer();
      if (viewer && input && input.value.trim() && this.searchActive) viewer.textSearchModule.searchPrevious();
    }
  }
};
</script>

<style>
.pdf-navigation-layout { display: flex; height: 640px; }
.pdf-navigation-viewer { position: relative; flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; border: 1px solid #e0e0e0; border-right: 0; overflow: hidden; }
#pdfNavigationToolbar, #textSearchToolbar, #pdfNavigationViewer { flex-shrink: 0; }
#pdfNavigationViewer { flex: 1; min-height: 0; overflow: hidden; }
#pdfNavigationViewer .e-pdfviewer, #pdfNavigationViewer .e-pdfviewer-page-container { overflow-x: hidden !important; }
#pdfNavigationFileUpload { display: none; }
.pdf-navigation-viewer #textSearchToolbar { position: absolute; top: 40px; left: auto; right: 0; z-index: 3; width: 316px; max-width: calc(100% - 16px); box-sizing: border-box; }
.pdf-navigation-search { position: relative; display: flex; flex-direction: column; align-items: stretch; gap: 8px; width: 100%; min-height: 40px; padding: 12px 16px; border: 1px solid #ddd; border-radius: 0 0 6px 6px; background: #fff; box-shadow: 0 2px 6px rgba(0, 0, 0, .16); box-sizing: border-box; }
.pdf-navigation-search-elements { display: flex; align-items: center; gap: 4px; min-width: 0; flex: 1; }
.pdf-navigation-search .e-pv-search-input { display: flex; flex: 1; min-width: 120px; }
.pdf-navigation-search .e-pv-search-input { border-bottom: 0; box-shadow: none; }
.pdf-navigation-search .e-pv-search-input::before, .pdf-navigation-search .e-pv-search-input::after { display: none; }
.pdf-navigation-search .e-pv-search-input .e-input { min-width: 0; padding: 6px 0; border: 0; border-bottom: 1px solid #777; box-shadow: none; }
.pdf-navigation-search .e-pv-search-input .e-input:hover, .pdf-navigation-search .e-pv-search-input .e-input:focus { border-bottom: 1px solid #777; box-shadow: none; outline: none; }
.pdf-navigation-search .e-input-search-group-icon { display: flex; align-items: center; justify-content: center; width: 30px; cursor: pointer; }
.pdf-navigation-search .e-pv-search-btn:disabled { cursor: default; opacity: .5; }
.pdf-navigation-search .e-pv-search-btn { width: 30px; height: 30px; cursor: pointer; }
.pdf-navigation-match-case { display: flex; align-items: center; margin-left: 0; font-size: 14px; white-space: nowrap; }
.pdf-navigation-match-case label { display: flex; align-items: center; gap: 4px; cursor: pointer; }
.pdf-navigation-page-count { margin: 0 6px; font-size: 13px; color: #666; }
.pdf-navigation-bookmarks { width: 300px; border: 1px solid #e0e0e0; background: #fafafa; display: flex; flex-direction: column; }
.pdf-navigation-bookmarks-header { padding: 14px; border-bottom: 1px solid #e0e0e0; background: #fff; font-weight: 600; font-size: 14px; color: #333; }
.pdf-navigation-bookmarks-content { display: flex; flex: 1; flex-direction: column; min-height: 0; overflow: hidden; padding: 12px 10px; }
.pdf-navigation-bookmarks-count { padding: 0 0 12px; font-size: 13px; }
.pdf-navigation-bookmarks-list { flex: 1; overflow: auto; min-height: 0; padding-right: 2px; }
.bookmarks-list-item { display: block; width: 100%; min-height: 64px; padding: 12px 10px; margin: 0 0 8px; border: 0; border-left: 4px solid transparent; border-radius: 2px; border-bottom: 1px solid #f0f0f0; background: #f9f9f9; text-align: left; cursor: pointer; box-sizing: border-box; transition: background-color 0.2s ease; }
.bookmarks-list-item:hover, .bookmarks-list-item:focus, .bookmarks-list-item-selected { background: #edf4ff; outline: none; }
.bookmarks-list-item-selected { border-left-color: #c5cbd3; }
.bookmarks-list-item .e-list-item-header { display: block; margin-bottom: 4px; font-weight: 600; font-size: 12px; }
.bookmarks-list-item .e-list-content { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
.e-pv-current-page-number { width: 50px !important; min-width: 40px !important; max-width: 80px !important; padding: 4px 6px !important; font-size: 12px !important; text-align: center !important; }
.e-pv-toolbar .e-toolbar-item .e-icons::before { color: #424242 !important; }
.e-pv-toolbar .e-toolbar-item:hover .e-icons::before { color: #212121 !important; }
.e-pv-toolbar .e-toolbar-item .e-tbar-btn { color: #424242 !important; }
.e-pv-toolbar .e-toolbar-item:hover .e-tbar-btn { color: #212121 !important; }
.pdf-navigation-search .e-icons { color: #424242 !important; }
.pdf-navigation-search .e-icons:hover { color: #212121 !important; }
.pdf-navigation-empty { padding: 24px 12px; color: #666; text-align: center; font-size: 13px; }
.pdf-navigation-empty p { margin: 0 0 8px; }
.pdf-navigation-empty span { color: #999; font-size: 12px; }
@media (max-width: 767px) {
  .pdf-navigation-layout { display: block; height: auto; }
  .pdf-navigation-bookmarks { width: 100%; height: 260px; }
}
</style>
