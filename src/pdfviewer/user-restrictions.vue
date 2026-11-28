<template>
  <div>
    <div id="action-description">
      <p>
        This sample demonstrates role-based access control in the PDF Viewer.
        The <b>User</b> dropdown allows switching between <b>Admin</b>,
        <b>User</b>, and <b>Read-Only User</b> roles. When a document is
        loaded, the permissions associated with the selected role are applied
        dynamically to the viewer.
      </p>
    </div>

    <div class="control-section">
      <!-- Role Header Bar -->
      <div class="pdfviewer-role-header">
        <div class="pdfviewer-role-info">
          <span
            class="pdfviewer-role-badge"
            :style="{
              background: roleInfo.badgeBg,
              color: roleInfo.badgeColor,
            }"
          >
            {{ roleInfo.badge }}
          </span>
          <span class="pdfviewer-role-text">{{ roleInfo.text }}</span>
        </div>
        <div class="pdfviewer-role-dropdown">
          <ejs-dropdownlist
            id="userDropdown"
            ref="userDropdownRef"
            :value="currentUser"
            :dataSource="userOptions"
            :fields="userFields"
            :width="240"
            popupHeight="120px"
            :change="onUserChange"
          ></ejs-dropdownlist>
        </div>
      </div>

      <!-- PDF Viewer -->
      <div class="pdfviewer-container">
        <ejs-pdfviewer
          id="pdfviewer"
          ref="pdfviewer"
          :documentPath="documentPath"
          :resourceUrl="resourceUrl"
          :documentLoad="documentLoad"
          style="height: 500px;"
        ></ejs-pdfviewer>
      </div>
    </div>

    <div id="description">
      <p>
          This sample demonstrates role-based access control in the PDF Viewer. A role dropdown switches between Admin, User, and Read-Only User roles, and permissions associated with the selected role are applied dynamically to the loaded document via PDF Viewer APIs such as <code>annotationSettings</code>, <code>formFieldCollections</code>, <code>toolbarSettings</code>, <code>enableDownload</code>, and <code>enablePageOrganizer</code>.
      </p>
      <p><strong>Key Features</strong></p>

      <ul>
       <li>Role-based access control with Admin, User, and Read-Only User roles</li>
       <li>Admin: full access to annotations, form fields, text selection, page organization, download, and all toolbar actions</li>
       <li>User: can create annotations, edit only their own annotations, and reply to others' annotations</li>
       <li>Read-Only User: Can view the PDF, including existing annotations and form fields, but cannot interact with, modify, download content or organize pages.</li>
       <li>Annotation lock and allowed interactions applied per role using <code>annotationSettings</code></li>
       <li>Form field read-only state toggled per role using <code>formDesignerModule.updateFormField</code></li>
       <li>Toolbar items customized per role using <code>toolbarSettings</code></li>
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
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';

const ROLE_INFO = {
  Admin: {
    badge: 'Admin',
    badgeBg: '#dcfce7',
    badgeColor: '#15803d',
    text: 'Full access to create, view, edit, delete, and manage all annotations across the application.',
  },
  User: {
    badge: 'User',
    badgeBg: '#dbeafe',
    badgeColor: '#1d4ed8',
    text: 'Can create annotations, modify their own annotations, and reply to annotations created by others.',
  },
  ReadOnlyUser: {
    badge: 'Read-Only User',
    badgeBg: '#fef3c7',
    badgeColor: '#b45309',
    text: 'Can view annotations and PDFs but cannot create, edit, delete, or reply.',
  },
};

export default {
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
    'ejs-dropdownlist': DropDownListComponent,
  },
  data() {
    return {
      currentUser: 'Admin',
      documentPath:
        'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl:
        'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
      userOptions: [
        { text: 'Ryan Hodson', value: 'Admin' },
        { text: 'Elton Stoneman', value: 'User' },
        { text: 'Cody Lindley', value: 'ReadOnlyUser' },
      ],
      userFields: {
        text: 'text',
        value: 'value',
      },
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
  computed: {
    roleInfo: function () {
      return ROLE_INFO[this.currentUser] || ROLE_INFO['Admin'];
    },
  },
  methods: {
    applyRolePermissions(role) {
      var viewer = document.getElementById('pdfviewer').ej2_instances[0];
      if (!viewer) {
        return;
      }

      var isAdmin = role === 'Admin';
      var isUser = role === 'User';
      var isReadOnlyUser = role === 'ReadOnlyUser';

      var dropdown = this.$refs.userDropdownRef
        ? this.$refs.userDropdownRef.ej2Instances
        : null;
      var currentAuthor =
        dropdown && dropdown.text ? dropdown.text : '';

      // Configure default annotation settings
      viewer.annotationSettings = {
        author: currentAuthor,
      };

      if (isReadOnlyUser) {
        var commentPanel = document.querySelector('.e-pv-comment-panel');
        if (commentPanel && commentPanel.style.display === 'block') {
          viewer.isCommandPanelOpen = true;
          viewer.isCommandPanelOpen = false;
        }
      }

      // Handle existing annotations
      if (viewer.annotationCollection) {
        for (var i = 0; i < viewer.annotationCollection.length; i++) {
          var annotation = viewer.annotationCollection[i];
          if (annotation.annotationSettings) {
            var annotationAuthor = annotation.author || '';

            if (isAdmin) {
              annotation.annotationSettings = {
                author: currentAuthor,
                isLock: false,
              };
            } else if (isUser) {
              // User can only edit own annotations
              annotation.annotationSettings = {
                author: currentAuthor,
                isLock: annotationAuthor !== currentAuthor,
                allowedInteractions: ['None'],
              };
            } else {
              // ReadOnly User
              annotation.annotationSettings = {
                isLock: true,
                allowedInteractions: ['None'],
              };
            }

            if (viewer.annotation) {
              viewer.annotation.editAnnotation(annotation);
            }
          }
        }
      }

      // Form Field Permissions
      if (viewer.formFieldCollections) {
        for (var f = 0; f < viewer.formFieldCollections.length; f++) {
          var field = viewer.formFieldCollections[f];
          if (viewer.formDesignerModule) {
            viewer.formDesignerModule.updateFormField(field, {
              isReadOnly: !isAdmin,
            });
          }
        }
      }

      // General Permissions
      if (isAdmin || isUser) {
        viewer.enableTextSelection = true;
        viewer.enableDownload = true;
        viewer.enablePageOrganizer = true;
        viewer.contextMenuOption = 'RightClick';
      } else {
        // ReadOnlyUser
        viewer.enableTextSelection = false;
        viewer.enableDownload = false;
        viewer.enablePageOrganizer = false;
        viewer.contextMenuOption = 'None';

        viewer.isFormDesignerToolbarVisible = false;

        if (viewer.toolbarModule) {
          viewer.toolbarModule.showAnnotationToolbar(false);
        }
      }

      // Toolbar Settings
      if (isAdmin || isUser) {
        viewer.toolbarSettings = {
          showTooltip: true,
          toolbarItems: [
            'OpenOption',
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
        };
      } else {
        viewer.toolbarSettings = {
          showTooltip: true,
          toolbarItems: [
            'OpenOption',
            'PageNavigationTool',
            'MagnificationTool',
            'PanTool',
            'PrintOption',
          ],
        };
      }

      viewer.dataBind();
    },
    documentLoad: function (args) {
      this.applyRolePermissions(this.currentUser);
    },
    onUserChange: function (args) {
      this.currentUser = args.value;
      this.applyRolePermissions(args.value);
    },
  },
};
</script>

<style scoped>
/* Role Header Bar */
.pdfviewer-role-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 16px 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  font-family: Inter, 'Segoe UI', Arial, sans-serif;
}

.pdfviewer-role-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pdfviewer-role-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  display: inline-block;
}

.pdfviewer-role-text {
  font-size: 13px;
  color: #6b7280;
}

.pdfviewer-role-dropdown {
  width: 240px;
}

/* PDF Viewer container */
.pdfviewer-container {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  margin-bottom: 16px;
}
</style>