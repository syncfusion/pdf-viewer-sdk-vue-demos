<template>
  <div>
    <div id="action-description">
      <p>
        Explore how to tailor context menus for PDF pages, annotations, and form
        fields in this sample.
      </p>
    </div>

    <div class="pV-sb-content">
      <div
        class="col-lg-9 control-section pdfviewer-control-section"
      >
        <div class="content-wrapper">
          <ejs-pdfviewer
            id="pdfViewer"
            ref="pdfviewer"
            :documentPath="documentPath"
            :resourceUrl="resourceUrl"
            :documentLoad="documentLoaded"
            :customContextMenuBeforeOpen="customContextMenuBeforeOpen"
            :customContextMenuSelect="customContextMenuSelect"
            :textSelectionEnd="textSelectionEnd"
            style="height: calc(100vh - 230px); display: block"
          >
          </ejs-pdfviewer>
        </div>
      </div>

      <div class="col-lg-3 pdfviewer-property-section">
        <div class="pdfviewer-property-container">
          <h5><b>Properties</b></h5>
        </div>

        <table style="width: 100%">
          <tbody>
            <tr>
              <td class="pdfviewer-contextmenu-checkbox-label">
                Hide Default Context Menu
              </td>
              <td>
                <ejs-checkbox
                  id="hide"
                  ref="hide"
                  :checked="hideDefaultContextMenu"
                  @change="contextmenuHelper"
                ></ejs-checkbox>
              </td>
            </tr>
            <tr>
              <td class="pdfviewer-contextmenu-checkbox-label">
                Add Custom option at bottom
              </td>
              <td>
                <ejs-checkbox
                  id="toolbar"
                  ref="toolbar"
                  :checked="addCustomOptionAtBottom"
                  @change="contextmenuHelper"
                ></ejs-checkbox>
              </td>
            </tr>

            <tr v-if="showCategorySelects">
              <td colspan="2">
                <div class="pdfviewer-contextmenu-multiselect">
                  <label class="pdfviewer-contextmenu-label"
                    >Annotation Options:</label
                  >
                  <ejs-multiselect
                    id="annotation-menu-select"
                    ref="annotationSelect"
                    :dataSource="annotationData"
                    :fields="multiSelectFields"
                    :value="annotationSelectedIds"
                    width="220px"
                    mode="CheckBox"
                    :showSelectAll="false"
                    :showDropDownIcon="true"
                    placeholder="Select annotation options"
                    @change="handleCategoryChange"
                  ></ejs-multiselect>

                  <label
                    class="pdfviewer-contextmenu-label pdfviewer-contextmenu-category-label"
                  >
                    Text Selection Options:
                  </label>
                  <ejs-multiselect
                    id="text-selection-menu-select"
                    ref="textSelectionSelect"
                    :dataSource="textSelectionData"
                    :fields="multiSelectFields"
                    :value="textSelectionSelectedIds"
                    width="220px"
                    mode="CheckBox"
                    :showSelectAll="false"
                    :showDropDownIcon="true"
                    placeholder="Select text selection options"
                    @change="handleCategoryChange"
                  ></ejs-multiselect>

                  <label
                    class="pdfviewer-contextmenu-label pdfviewer-contextmenu-category-label"
                  >
                    Form Fields Options:
                  </label>
                  <ejs-multiselect
                    id="form-fields-menu-select"
                    ref="formFieldsSelect"
                    :dataSource="formFieldsData"
                    :fields="multiSelectFields"
                    :value="formFieldsSelectedIds"
                    width="220px"
                    mode="CheckBox"
                    :showSelectAll="false"
                    :showDropDownIcon="true"
                    placeholder="Select form fields options"
                    @change="handleCategoryChange"
                  ></ejs-multiselect>

                  <button
                    id="apply-menu-btn"
                    class="e-btn e-primary pdfviewer-contextmenu-customize-button"
                    @click="applyContextMenu"
                  >
                    Customize
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div id="description">
      <p>
        This sample demonstrates the custom context menu capability of the Syncfusion Vue PDF Viewer, 
        which allows developers to extend the right-click menu with custom actions tailored to different selection
        contexts. The sample renders a PDF Viewer with a properties panel providing checkboxes to hide the
        default context menu and to display custom items at the bottom, along with categorized MultiSelect
        dropdowns to configure which custom actions appear for annotations, text selections, and form fields.
        When a user right-clicks on selected text, an annotation, or a form field, the appropriate custom menu
        items are dynamically shown or hidden based on the current selection and configuration.
      </p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents with full toolbar, navigation, text selection, 
          text search, annotation, form fields, form designer, and page organizer support.
        </li>
        <li><strong>Custom context menu items</strong> - Adds custom menu items such as Search In Google, Lock Annotation, 
          Unlock Annotation, Add Rectangle, Set Read Only, and Remove Read Only via the <code>addCustomMenu</code> API.
        </li>
        <li><strong>Hide default context menu</strong> - Provides a checkbox option to hide all built-in context menu items 
         and show only the custom items.
        </li>
        <li><strong>Custom items at bottom</strong> - Provides a checkbox option to append custom menu items 
          at the bottom of the default context menu instead of replacing it.
        </li>
        <li><strong>Add rectangle from text selection</strong> - Converts the bounds of the current text selection 
        into a rectangle annotation on the active page.</li>
        <li><strong>Lock and unlock annotations</strong> - Toggles the <code>isLock</code> property on 
        selected annotations to prevent or allow further editing.</li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/getting-started">Getting Started with Vue PDF Viewer</a></li>
        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/how-to/custom-context-menu">Customize Context Menu</a></li>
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
#pdfViewer {
  height: 640px;
}

.pV-sb-content {
  display: flex;
  flex-direction: row;
  width: 100%;
  box-sizing: border-box;
}

.pV-sb-content > [class*="col-lg-9"] {
  flex: 1 1 auto;
  min-width: 0;
}

.pV-sb-content > [class*="col-lg-3"] {
  flex: 0 0 260px;
  width: 260px;
  max-width: 260px;
  box-sizing: border-box;
}

.pdfviewer-property-section {
  padding: 10px 15px 20px 15px;
  box-sizing: border-box;
  overflow: hidden;
}

.pdfviewer-control-section {
  border-right: 1px solid #d7d7d7;
}

.pdfviewer-property-container {
  padding-bottom: 20px;
}

.pdfviewer-contextmenu-multiselect {
  padding-top: 10px;
  max-width: 100%;
}

.pdfviewer-contextmenu-multiselect .e-multiselect,
.pdfviewer-contextmenu-multiselect .e-ddl,
.pdfviewer-contextmenu-multiselect .e-input-group {
  max-width: 100%;
}

.pdfviewer-contextmenu-label {
  display: block;
  margin-bottom: 8px;
}

.pdfviewer-contextmenu-category-label {
  margin-top: 16px;
}

.pdfviewer-contextmenu-customize-button {
  margin-top: 18px;
}
.pdfviewer-contextmenu-checkbox-label {
  padding: 10px;
}
#apply-menu-btn {
  width: 100%;
}
</style>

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
import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
import {
  MultiSelectComponent,
  CheckBoxSelection,
} from '@syncfusion/ej2-vue-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';

export default {
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
    'ejs-checkbox': CheckBoxComponent,
    'ejs-multiselect': MultiSelectComponent,
    'ejs-button': ButtonComponent,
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
    multiselect: [CheckBoxSelection],
  },

  data: function () {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl:
        'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',

      isInitialRender: true,
      hideDefaultContextMenu: false,
      addCustomOptionAtBottom: false,
      showCategorySelects: false,

      multiSelectFields: {
        text: 'text',
        value: 'id',
      },

      selectedMenuIds: [
        'search_in_google',
        'add_rectangle',
        'lock_annotation',
        'unlock_annotation',
      ],

      annotationSelectedIds: ['lock_annotation', 'unlock_annotation'],
      textSelectionSelectedIds: ['search_in_google', 'add_rectangle'],
      formFieldsSelectedIds: ['read_only_true', 'read_only_false'],

      lastTextSelectionBounds: [],
      lastTextSelectionPageNumber: 1,

      annotationData: [
        { id: 'lock_annotation', text: 'Lock Annotation' },
        { id: 'unlock_annotation', text: 'Unlock Annotation' },
      ],

      textSelectionData: [
        { id: 'search_in_google', text: 'Search In Google' },
        { id: 'add_rectangle', text: 'Add Rectangle' },
      ],

      formFieldsData: [
        { id: 'read_only_true', text: 'Set Read Only' },
        { id: 'read_only_false', text: 'Remove Read Only' },
      ],

      menuItems: [
        {
          text: 'Search In Google',
          id: 'search_in_google',
          iconCss: 'e-icons e-de-ctnr-find',
        },
        {
          text: 'Lock Annotation',
          id: 'lock_annotation',
          iconCss: 'e-icons e-lock',
        },
        {
          text: 'Unlock Annotation',
          id: 'unlock_annotation',
          iconCss: 'e-icons e-unlock',
        },
        {
          text: 'Add Rectangle',
          id: 'add_rectangle',
          iconCss: 'e-icons e-rectangle',
        },
      ],
    };
  },

  methods: {
    getViewer: function () {
      return this.$refs.pdfviewer && this.$refs.pdfviewer.ej2Instances;
    },

    getCheckboxChecked: function (refName, fallback) {
      var checkbox = this.$refs[refName];
      return checkbox && checkbox.ej2Instances
        ? !!checkbox.ej2Instances.checked
        : !!fallback;
    },

    documentLoaded: function () {
      if (!this.isInitialRender) {
        return;
      }

      this.isInitialRender = false;

      if (!this.addCustomOptionAtBottom) {
        return;
      }

      var viewer = this.getViewer();
      if (!viewer) {
        return;
      }

      var selectedItems = this.buildSelectedMenuItems([
        ...this.selectedMenuIds,
        ...this.formFieldsSelectedIds,
      ]);

      viewer.addCustomMenu(selectedItems, this.hideDefaultContextMenu, true);
    },

    customContextMenuSelect: function (args) {
      switch (args.id) {
        case 'search_in_google':
          this.searchSelectedText();
          break;
        case 'add_rectangle':
          this.addRectangleFromSelection();
          break;
        case 'lock_annotation':
          this.setAnnotationLock(true, args);
          break;
        case 'unlock_annotation':
          this.setAnnotationLock(false, args);
          break;
        case 'read_only_true':
          this.setSelectedFormFieldsReadOnly(true, args);
          break;
        case 'read_only_false':
          this.setSelectedFormFieldsReadOnly(false, args);
          break;
        default:
          break;
      }
    },

    customContextMenuBeforeOpen: function (args) {
      var viewer = this.getViewer();
      if (!viewer) {
        return;
      }

      var hideDefaultChecked = this.getCheckboxChecked(
        'hide',
        this.hideDefaultContextMenu
      );
      var showCustomBottomChecked = this.getCheckboxChecked(
        'toolbar',
        this.addCustomOptionAtBottom
      );

      this.hideDefaultContextMenu = hideDefaultChecked;
      this.addCustomOptionAtBottom = showCustomBottomChecked;

      // Default Syncfusion menu only.
      if (!hideDefaultChecked && !showCustomBottomChecked) {
        return;
      }

      if (hideDefaultChecked && !showCustomBottomChecked) {
        viewer.contextMenuOption = 'None';
        args.cancel = true;
        return;
      }

      var isTextSelected = this.hasTextSelection();
      var hasAnnotations = this.selectedAnnotations.length > 0;
      var hasFormFields = this.selectedFormFields.length > 0;

      var customMenuIds = new Set([
        'search_in_google',
        'add_rectangle',
        'lock_annotation',
        'unlock_annotation',
        'read_only_true',
        'read_only_false',
      ]);

      for (var i = 0; i < args.ids.length; i++) {
        var id = args.ids[i];
        var element = document.getElementById(id);

        if (!element) {
          continue;
        }

        element.style.display = 'none';

        // Hide default items when custom-only mode is enabled.
        if (
          hideDefaultChecked &&
          showCustomBottomChecked &&
          !customMenuIds.has(id)
        ) {
          continue;
        }

        // TEXT SELECTION MODE.
        if (isTextSelected) {
          if (
            (id === 'search_in_google' &&
              this.textSelectionSelectedIds.includes('search_in_google')) ||
            (id === 'add_rectangle' &&
              this.textSelectionSelectedIds.includes('add_rectangle'))
          ) {
            element.style.display = 'block';
            continue;
          }

          if (customMenuIds.has(id)) {
            continue;
          }
        }

        // ANNOTATION MODE.
        else if (hasAnnotations) {
          if (
            (id === 'lock_annotation' || id === 'unlock_annotation') &&
            this.annotationSelectedIds.includes(id) &&
            this.shouldShowAnnotationAction(id)
          ) {
            element.style.display = 'block';
            continue;
          }

          if (customMenuIds.has(id)) {
            continue;
          }
        }

        // FORM FIELD MODE.
        else if (hasFormFields) {
          if (
            (id === 'read_only_true' || id === 'read_only_false') &&
            this.formFieldsSelectedIds.includes(id) &&
            this.shouldShowReadOnlyAction(id)
          ) {
            element.style.display = 'block';
            continue;
          }

          if (id === 'formfield properties') {
            element.style.display = 'block';
            continue;
          }

          if (customMenuIds.has(id)) {
            continue;
          }
        } else {
          // No selection.
          if (customMenuIds.has(id)) {
            continue;
          }
        }

        // Show normal menu items only if defaults are enabled.
        if (!hideDefaultChecked) {
          element.style.display = 'block';
        }
      }
    },

    contextmenuHelper: function (args) {
      var viewer = this.getViewer();
      var hide = this.$refs.hide.ej2Instances;
      var toolbar = this.$refs.toolbar.ej2Instances;
      if (args && typeof args.checked === 'boolean') {
        if (hide && toolbar) {
          this.hideDefaultContextMenu = hide.checked;
          this.addCustomOptionAtBottom = toolbar.checked;
        }
      }

      this.showCategorySelects = !!this.addCustomOptionAtBottom;

      if (!viewer) {
        return;
      }

      if (!this.addCustomOptionAtBottom) {
        viewer.addCustomMenu([], false, true);
        viewer.contextMenuOption = this.hideDefaultContextMenu
          ? 'None'
          : 'RightClick';
        return;
      }

      // Custom context menus require right-click handling.
      viewer.contextMenuOption = 'RightClick';

      var activeIds = this.selectedMenuIds.length
        ? this.selectedMenuIds
        : [
            'search_in_google',
            'add_rectangle',
            'lock_annotation',
            'unlock_annotation',
          ];

      var menuIds = [...new Set([...activeIds, ...this.formFieldsSelectedIds])];

      viewer.addCustomMenu(
        this.buildSelectedMenuItems(menuIds),
        this.hideDefaultContextMenu,
        true
      );
    },

    handleCategoryChange: function () {
      var annotationSelect = this.$refs.annotationSelect;
      var textSelectionSelect = this.$refs.textSelectionSelect;
      var formFieldsSelect = this.$refs.formFieldsSelect;

      if (annotationSelect && annotationSelect.ej2Instances) {
        this.annotationSelectedIds = annotationSelect.ej2Instances.value || [];
      }
      if (textSelectionSelect && textSelectionSelect.ej2Instances) {
        this.textSelectionSelectedIds =
          textSelectionSelect.ej2Instances.value || [];
      }
      if (formFieldsSelect && formFieldsSelect.ej2Instances) {
        this.formFieldsSelectedIds = formFieldsSelect.ej2Instances.value || [];
      }
    },

    applyContextMenu: function () {
      var viewer = this.getViewer();
      if (!viewer) {
        return;
      }

      this.handleCategoryChange();

      if (!this.addCustomOptionAtBottom) {
        viewer.addCustomMenu([], false, true);
        viewer.contextMenuOption = this.hideDefaultContextMenu
          ? 'None'
          : 'RightClick';
        return;
      }

      viewer.contextMenuOption = 'RightClick';

      this.selectedMenuIds = [
        ...this.annotationSelectedIds,
        ...this.textSelectionSelectedIds,
        ...this.formFieldsSelectedIds,
      ];

      viewer.addCustomMenu(
        this.buildSelectedMenuItems(this.selectedMenuIds),
        this.hideDefaultContextMenu,
        true
      );
    },

    textSelectionEnd: function (args) {
      var viewer = this.getViewer();
      this.lastTextSelectionPageNumber =
        args.pageNumber || (viewer && viewer.currentPageNumber) || 1;
      this.lastTextSelectionBounds = args.textBounds || [];
    },

    addRectangleFromSelection: function () {
      var viewer = this.getViewer();
      if (!viewer || !this.lastTextSelectionBounds.length) {
        return;
      }

      var firstBound = this.lastTextSelectionBounds[0];
      var lastBound =
        this.lastTextSelectionBounds[this.lastTextSelectionBounds.length - 1];

      var left = Number(
        firstBound.left != null
          ? firstBound.left
          : firstBound.x != null
          ? firstBound.x
          : 0
      );
      var top = Number(
        firstBound.top != null
          ? firstBound.top
          : firstBound.y != null
          ? firstBound.y
          : 0
      );
      var right = Number(
        lastBound.right != null
          ? lastBound.right
          : (lastBound.left != null
              ? lastBound.left
              : lastBound.x != null
              ? lastBound.x
              : 0) + (lastBound.width || 0)
      );
      var bottom = Number(
        lastBound.bottom != null
          ? lastBound.bottom
          : (lastBound.top != null
              ? lastBound.top
              : lastBound.y != null
              ? lastBound.y
              : 0) + (lastBound.height || 0)
      );

      viewer.annotation.addAnnotation('Rectangle', {
        offset: { x: left, y: top },
        pageNumber:
          this.lastTextSelectionPageNumber || viewer.currentPageNumber,
        width: Math.max(1, right - left),
        height: Math.max(1, bottom - top),
      });
    },

    buildSelectedMenuItems: function (selectedIds) {
      var selected = new Set(selectedIds);
      var items = this.menuItems
        .filter(function (item) {
          return !!item.id && selected.has(item.id);
        })
        .map(function (item) {
          return Object.assign({}, item);
        });

      if (selected.has('read_only_true')) {
        items.push({
          text: 'Set Read Only',
          id: 'read_only_true',
          iconCss: 'e-icons e-lock',
        });
      }

      if (selected.has('read_only_false')) {
        items.push({
          text: 'Remove Read Only',
          id: 'read_only_false',
          iconCss: 'e-icons e-unlock',
        });
      }

      return items;
    },

    searchSelectedText: function () {
      var viewer = this.getViewer();
      var textSelectionModule = viewer && viewer.textSelectionModule;

      if (
        !textSelectionModule ||
        !textSelectionModule.isTextSelection ||
        !textSelectionModule.selectionRangeArray
      ) {
        return;
      }

      var selectedText = textSelectionModule.selectionRangeArray
        .map(function (range) {
          return range.textContent || '';
        })
        .filter(function (text) {
          return /\S/.test(text);
        })
        .join(' ')
        .trim();

      if (!selectedText) {
        return;
      }

      window.open(
        'https://www.google.com/search?q=' + encodeURIComponent(selectedText),
        '_blank',
        'noopener,noreferrer'
      );
    },

    hasTextSelection: function () {
      var viewer = this.getViewer();
      return !!(
        viewer &&
        viewer.textSelectionModule &&
        viewer.textSelectionModule.isTextSelection
      );
    },

    shouldShowAnnotationAction: function (id) {
      var annotations = this.selectedAnnotations;
      if (!annotations.length) {
        return false;
      }

      var isLockOption = id === 'lock_annotation';
      var signatureTypes = new Set([
        'HandWrittenSignature',
        'SignatureText',
        'SignatureImage',
      ]);

      return annotations.some(function (annotation) {
        if (!annotation || !annotation.annotationSettings) {
          return false;
        }

        if (
          isLockOption &&
          signatureTypes.has(annotation.shapeAnnotationType)
        ) {
          return false;
        }

        var isLocked = !!annotation.annotationSettings.isLock;
        return isLockOption ? !isLocked : isLocked;
      });
    },

    shouldShowReadOnlyAction: function (id) {
      var formFields = this.selectedFormFields;
      if (!formFields.length) {
        return false;
      }

      var setReadOnly = id === 'read_only_true';

      return formFields.some(function (formField) {
        var isReadOnly = !!(formField.isReadonly != null
          ? formField.isReadonly
          : formField.isReadOnly);
        return setReadOnly ? !isReadOnly : isReadOnly;
      });
    },

    setAnnotationLock: function (isLocked, args) {
      var viewer = this.getViewer();
      var selectedAnnotations = this.selectedAnnotations;
      if (!viewer || !selectedAnnotations.length) {
        return;
      }

      var selectedAnnotationIds = new Set(
        selectedAnnotations.map(function (annotation) {
          return annotation.id || annotation.uniqueKey;
        })
      );

      for (var i = 0; i < (viewer.annotationCollection || []).length; i++) {
        var annotation = viewer.annotationCollection[i];
        var annotationId = annotation.id || annotation.uniqueKey;

        if (!selectedAnnotationIds.has(annotationId)) {
          continue;
        }

        annotation.annotationSettings = annotation.annotationSettings || {};
        annotation.annotationSettings.isLock = isLocked;
        annotation.isCommentLock = isLocked;
        viewer.annotation.editAnnotation(annotation);
      }

      args.cancel = false;
    },

    setSelectedFormFieldsReadOnly: function (isReadOnly, args) {
      var viewer = this.getViewer();
      if (!viewer) {
        return;
      }

      for (var i = 0; i < this.selectedFormFields.length; i++) {
        var selectedFormField = this.selectedFormFields[i];
        if (selectedFormField) {
          viewer.formDesignerModule.updateFormField(selectedFormField, {
            isReadOnly: isReadOnly,
          });
        }
      }

      args.cancel = false;
    },
  },

  computed: {
    selectedAnnotations: function () {
      var viewer = this.getViewer();
      return (
        (viewer && viewer.selectedItems && viewer.selectedItems.annotations) ||
        []
      );
    },

    selectedFormFields: function () {
      var viewer = this.getViewer();
      return (
        (viewer && viewer.selectedItems && viewer.selectedItems.formFields) ||
        []
      );
    },
  },
};
</script>