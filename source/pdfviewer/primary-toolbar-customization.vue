<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <div class="sample-container">
          <div class="viewer-section">
            <ejs-pdfviewer
              id="primaryToolbarViewer"
              ref="primaryToolbarViewer"
              :documentPath="documentPath"
              :resourceUrl="resourceUrl"
              :toolbarSettings="toolbarSettings"
              :toolbarClick="(args) => toolbarClick(args)"
              :showNotificationDialog="showNotificationDialog"
              style="height: calc(100vh - 230px); width: 100%;"
            >
            </ejs-pdfviewer>
            <input type="file" id="fileUpload" accept=".pdf" style="display:none;" @change="onFileChange" />
          </div>
          <div class="property-section">
            <div class="property-panel-header">Select Toolbar Items</div>
            <div class="toolbar-dropdown">
              <button id="toolbarDropdownButton" class="toolbar-dropdown-button" type="button"
                :aria-expanded="isDropdownOpen ? 'true' : 'false'" @click="toggleToolbarDropdown">
                <span id="toolbarDropdownText">{{ selectedToolbarItems.length }} selected</span>
                <span class="toolbar-dropdown-arrow">&#9662;</span>
              </button>
              <div id="toolbarItems" class="toolbar-checkbox-list toolbar-checkbox-popup"
                :class="{ open: isDropdownOpen }" :style="isDropdownOpen ? 'display: flex;' : 'display: none;'">
                <label class="toolbar-checkbox-select-all">
                  <input id="toolbarSelectAllChk" type="checkbox"
                    :checked="isAllSelected" :indeterminate="isIndeterminate" @change="onSelectAllChange">
                  <span>Select All</span>
                </label>
                <label class="toolbar-checkbox-item" v-for="item in toolbarItemOptions" :key="item.value">
                  <input type="checkbox" :value="item.value" :checked="isToolbarItemSelected(item.value)"
                    @change="onToolbarItemChange(item.value)">
                  <span>{{ item.label }}</span>
                </label>
              </div>
            </div>
            <button id="customizeToolbar" class="e-btn e-primary" @click="updatePrimaryToolbar">Customize</button>
            <div class="add-item-section">
              <div class="property-panel-header">Custom Toolbar Item</div>
              <div class="text-customization-container">
                <div class="style-group">
                  <label class="dropdown-label">Select Item Type</label>
                  <div class="e-input-group ptc-select-wrap">
                    <select id="customItemType" class="e-dropdown-input ptc-select-input" v-model="pendingItemType">
                      <option value="">-- Select Item Type --</option>
                      <option value="text">Add Text Button</option>
                      <option value="icon">Select Icon Button</option>
                    </select>
                    <span class="e-input-group-icon e-icons e-caret-down ptc-select-arrow"
                      aria-hidden="true"></span>
                  </div>
                </div>
                <div id="textSection" v-show="pendingItemType === 'text'">
                  <template v-if="!(pendingButton && pendingButton.type === 'text')">
                    <button id="createTextButtonBtn" type="button" class="e-btn e-primary ptc-create-text-btn"
                      @click="openTextModal">
                      Create Text Button
                    </button>
                    <div class="ptc-section-hint">
                      Open the dialog to name your button and pick its style (font size, text/background/border colors).
                    </div>
                  </template>
                  <template v-else>
                    <div id="textSelectedSummary" class="selected-item-summary">
                      <div class="style-label">Selected Button</div>
                      <div class="selected-item-preview">
                        <button id="textSelectedPreviewBtn" type="button" class="ptc-preview-btn ptc-selected-preview-btn"
                          :style="pendingTextPreviewStyle">
                          {{ pendingButton.text }}
                        </button>
                      </div>
                    </div>
                  </template>
                </div>
                <div id="iconSection" v-show="pendingItemType === 'icon'">
                  <template v-if="!(pendingButton && pendingButton.type === 'icon')">
                    <button id="createIconButtonBtn" type="button" class="e-btn e-primary ptc-create-text-btn"
                      @click="openIconModal">
                      Create Icon Button
                    </button>
                    <div class="ptc-section-hint">
                      Open the dialog to pick an icon from the grid. The icon will appear in your toolbar.
                    </div>
                  </template>
                  <template v-else>
                    <div id="iconSelectedSummary" class="selected-item-summary">
                      <div class="style-label">Selected Icon</div>
                      <div class="selected-item-preview">
                        <button id="iconSelectedPreviewBtn" type="button" class="e-tbar-btn e-btn ptc-selected-preview-icon-btn"
                          :aria-label="pendingButton.icon" :title="pendingButton.icon">
                          <span class="e-icons" :class="pendingButton.icon"></span>
                        </button>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
              <div class="property-subheader">API Action</div>
              <div class="style-group">
                <div class="e-input-group ptc-select-wrap">
                  <select id="apiDropdown" class="e-dropdown-input ptc-select-input" v-model="pendingApi">
                    <option value="">-- Select API Action --</option>
                    <option v-for="option in apiOptions" :key="option.value" :value="option.value">
                      {{ option.label }}
                    </option>
                  </select>
                  <span class="e-input-group-icon e-icons e-caret-down ptc-select-arrow"
                    aria-hidden="true"></span>
                </div>
              </div>
              <div class="ptc-form-actions">
                <button id="clearFormButton" type="button" class="e-btn e-primary" @click="clearForm">
                  Clear
                </button>
                <button id="addToolbarButton" class="e-btn e-primary" @click="addToolbarButton">
                  ADD Item
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Text Button dialog -->
    <ejs-dialog id="textButtonModal" header="Create Text Button" :visible="showTextModal" :showCloseIcon="true"
      :isModal="true" width="440px" cssClass="simple-text-dialog ptc-text-dialog"
      :content="'textDialogContent'" :footerTemplate="'textDialogFooter'" @close="closeTextModal">
      <template v-slot:textDialogContent>
        <div class="dialog-form ptc-modal-body">
          <div v-if="popupError" class="modal-error-message">
            &#9888;&#65039; {{ popupError }}
          </div>
          <div class="modal-preview-section">
            <button id="textPreviewBtn" type="button" class="ptc-preview-btn" :style="textPreviewStyle">
              {{ textLabel || 'Button' }}
            </button>
          </div>
          <div class="ptc-row two-col">
            <div class="style-group">
              <label for="buttonNameInput">Button Name <span style="color:#dc2626;">*</span></label>
              <ejs-textbox id="buttonNameInput" type="text" placeholder="eg: Export" :value="textLabel"
                @input="onTextLabelInput" @change="onTextLabelChange" @keydown="onTextLabelKeydown">
              </ejs-textbox>
            </div>
            <div class="style-group">
              <label for="fontSizeInput">Font Size</label>
              <ejs-numerictextbox id="fontSizeInput" :value="textFontSize" :min="8" :max="32" format="n0"
                @change="onFontSizeChange">
              </ejs-numerictextbox>
            </div>
          </div>
          <div class="ptc-properties-header">Properties</div>
          <div class="ptc-row three-col">
            <div class="style-group ptc-color-cell">
              <label for="textColorInput">Text Color</label>
              <ejs-colorpicker id="textColorInput" mode="Palette" :value="textFontColor"
                @change="(args) => onColorChange('fontColor', args)"></ejs-colorpicker>
              <span class="ptc-color-hex">{{ textFontColor.toUpperCase() }}</span>
            </div>
            <div class="style-group ptc-color-cell">
              <label for="bgColorInput">Background Color</label>
              <ejs-colorpicker id="bgColorInput" mode="Palette" :value="textBgColor"
                @change="(args) => onColorChange('bgColor', args)"></ejs-colorpicker>
              <span class="ptc-color-hex">{{ textBgColor.toUpperCase() }}</span>
            </div>
            <div class="style-group ptc-color-cell">
              <label for="borderColorInput">Border Color</label>
              <ejs-colorpicker id="borderColorInput" mode="Palette" :value="textBorderColor"
                @change="(args) => onColorChange('borderColor', args)"></ejs-colorpicker>
              <span class="ptc-color-hex">{{ textBorderColor.toUpperCase() }}</span>
            </div>
          </div>
        </div>
      </template>
      <template v-slot:textDialogFooter>
        <div class="dialog-footer">
          <button id="textCancelButton" class="e-btn" type="button" @click="closeTextModal">Cancel</button>
          <button id="textCreateButton" class="e-btn e-primary" type="button" @click="createPendingTextButton">Create</button>
        </div>
      </template>
    </ejs-dialog>

    <!-- Create Icon Button dialog -->
    <ejs-dialog id="iconButtonModal" header="Create Icon Button" :visible="showIconModal" :showCloseIcon="true"
      :isModal="true" width="440px" cssClass="simple-text-dialog ptc-text-dialog ptc-icon-dialog"
      :content="'iconDialogContent'" :footerTemplate="'iconDialogFooter'" @close="closeIconModal">
      <template v-slot:iconDialogContent>
        <div class="dialog-form ptc-modal-body">
          <div v-if="popupError" class="modal-error-message">
            &#9888;&#65039; {{ popupError }}
          </div>
          <div class="modal-preview-section ptc-icon-preview">
            <span id="iconPreviewGlyph" class="e-icons" :class="selectedIcon"></span>
          </div>
          <div class="ptc-icon-section-label">Select Icon</div>
          <div class="ptc-icon-grid-wrap">
            <div id="iconGrid" class="ptc-icon-grid">
              <div v-for="iconClass in availableIcons" :key="iconClass" class="ptc-icon-grid-item"
                :class="{ selected: iconClass === selectedIcon }" :data-icon="iconClass" :title="iconClass"
                @click="handleIconClick(iconClass)">
                <span class="e-icons" :class="iconClass"></span>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template v-slot:iconDialogFooter>
        <div class="dialog-footer">
          <button id="iconCancelButton" class="e-btn" type="button" @click="closeIconModal">Cancel</button>
          <button id="iconCreateButton" class="e-btn e-primary" type="button" @click="createPendingIconButton">Create</button>
        </div>
      </template>
    </ejs-dialog>

    <div id="action-description">
      <p>This sample demonstrates how to customize the primary toolbar in the PDF Viewer by selecting a specific
        set of visible items and creating your own custom buttons mapped to viewer APIs.</p>
    </div>

    <div id="description">
      <p>
        This sample demonstrates how to customize the primary toolbar of the PDF Viewer by selecting which built-in items to display and by adding custom text or icon buttons that invoke viewer APIs. A property panel provides a checkbox drop-down for built-in toolbar items and a dialog-driven workflow for creating and styling custom buttons mapped to viewer actions.
      </p>

      <p><strong>Key Features</strong></p>
      <ul>
        <li>Select built-in primary toolbar items via a checkbox drop-down</li>
        <li>Add custom text buttons with customizable font size, text color, background color, and border color</li>
        <li>Add custom icon buttons by choosing from a scrollable icon grid</li>
        <li>Lock Annotation - lock all annotations and form fields using <code>viewer.annotationSettings</code></li>
        <li>Flatten PDF - flatten the loaded document via <code>viewer.saveAsBlob()</code> and reload it</li>
        <li>Add Watermark - draw a tiled watermark via <code>viewer.saveAsBlob()</code> and reload the document</li>
      </ul>

      <p><strong>Documentation Links</strong></p>
      <ul>
          <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/toolbar-customization/primary-toolbar">Primary Toolbar Customization</a></li>
          <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/annotation/text-markup-annotation">Annotation</a></li>
          <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/toolbar-customization/annotation-toolbar">Flatten document</a></li>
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
.text-customization-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.property-subheader {
  font-size: 15px;
  font-weight: 600;
  margin-top: 18px;
  margin-bottom: 8px;
  color: #333;
}

.selected-icon-preview {
  margin-top: 12px;
  padding: 12px;
  border-radius: 6px;
  background: #f3f8ff;
  border: 1px solid #0d6efd;
}

#selectedIconDisplay {
  text-align: center;
  margin-top: 8px;
  font-size: 30px;
  color: #0d6efd;
}

.text-placeholder-section {
  border: 1px solid #d7d7d7;
  border-radius: 6px;
  background: #fff;
  padding: 16px;
}

.sample-container {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.viewer-section {
  width: 70%;
  flex: 0 0 70%;
  min-width: 0;
  order: 1;
}

.property-section {
  width: 22%;
  flex: 0 0 30%;
  order: 2;
}

.property-panel-header {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}

.toolbar-checkbox-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid #d7d7d7;
  border-radius: 8px;
  background-color: #fff;
}

.toolbar-dropdown {
  position: relative;
  width: 100%;
}

.toolbar-dropdown-button {
  width: 100%;
  min-height: 44px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  font-size: 15px;
  cursor: pointer;
  box-sizing: border-box;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  font-weight: 500;
  color: #333;
}

.toolbar-dropdown-button:hover {
  border-color: #0d6efd;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.15);
  background: linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%);
  transform: translateY(-1px);
}

.toolbar-dropdown-button:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.1);
}

.toolbar-dropdown-button.open {
  border-color: #0d6efd;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.2);
}

.toolbar-dropdown-arrow {
  font-size: 25px;
  color: #666;
  transition: all 0.3s ease;
}

.toolbar-dropdown.open .toolbar-dropdown-arrow {
  color: #0d6efd;
  transform: rotate(180deg);
}

.toolbar-checkbox-popup {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  max-height: 320px;
  overflow-y: auto;
  z-index: 10;
  display: none;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
  animation: slideDownIn 0.2s ease-out;
}

@keyframes slideDownIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.toolbar-dropdown.open .toolbar-checkbox-popup {
  display: flex;
}

.toolbar-checkbox-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  cursor: pointer;
  padding: 10px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
  color: #333;
  user-select: none;
}

.toolbar-checkbox-item:hover {
  background-color: #f0f7ff;
  color: #0d6efd;
}

.toolbar-checkbox-item input {
  margin: 0;
  cursor: pointer;
  accent-color: #0d6efd;
}

/* Select-all row above the checkbox list */
.toolbar-checkbox-select-all {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #0d6efd;
  cursor: pointer;
  padding: 10px 12px;
  border-radius: 6px;
  user-select: none;
}

.toolbar-checkbox-select-all:hover {
  background-color: #f0f7ff;
}

.toolbar-checkbox-select-all input {
  margin: 0;
  cursor: pointer;
  accent-color: #0d6efd;
}

#customizeToolbar {
  margin-top: 16px;
  margin-bottom: 8px;
  width: 100%;
  box-sizing: border-box;
  transition: all 0.3s ease;
  text-transform: none;
  letter-spacing: normal;
}

#customizeToolbar:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(13, 110, 253, 0.2);
}

#customizeToolbar:active {
  transform: translateY(0);
}

#toolbarItems {
  width: 100%;
}

.add-item-section {
  margin-top: 25px;
  border-top: 1px solid #e0e0e0;
}

.add-item-dropdowns {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.dropdown-group {
  flex: 1;
  min-width: 0;
}

.dropdown-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #333;
}

.e-dropdown-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #c8c8c8;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  background-color: #fff;
  cursor: pointer;
  box-sizing: border-box;
}

.e-dropdown-input:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.25);
}

.ptc-select-wrap {
  position: relative;
  display: flex;
  align-items: stretch;
  width: 100%;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.ptc-select-wrap:hover {
  border-color: #0d6efd;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.12);
  background: linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%);
}

.ptc-select-wrap:focus-within {
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.1), 0 4px 12px rgba(13, 110, 253, 0.12);
}

.ptc-select-input {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  border: none !important;
  box-shadow: none !important;
  background: transparent;
  padding: 10px 34px 10px 12px !important;
  flex: 1;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  cursor: pointer;
}

.ptc-select-input option {
  padding: 10px;
  background: #fff;
  color: #333;
  font-weight: 500;
}

.ptc-select-input option:hover {
  background: linear-gradient(#0d6efd, #0d6efd);
  background-color: #0d6efd !important;
  color: #fff !important;
}

.ptc-select-input:focus {
  outline: none;
  border: none !important;
  box-shadow: none !important;
}

.ptc-select-arrow {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #0d6efd;
  pointer-events: none;
  transition: all 0.3s ease;
  font-weight: 600;
}

.ptc-select-wrap:hover .ptc-select-arrow {
  color: #0d6efd;
}

.icon-grid-scroll {
  border: 1px solid #d7d7d7;
  border-radius: 4px;
  padding: 8px;
  background-color: #fafafa;
  max-height: 200px;
  overflow-y: auto;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.icon-grid-item {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #d7d7d7;
  background-color: #fff;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 28px;
  color: #333;
}

.icon-grid-item:hover {
  background-color: #f0f8ff;
  border-color: #0d6efd;
  transform: scale(1.05);
}

.icon-grid-item.selected {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: #fff;
  box-shadow: 0 2px 8px rgba(13, 110, 253, 0.3);
}

.text-placeholder-section {
  width: 100%;
  min-width: 0;
  border: 1px solid #d7d7d7;
  padding: 12px;
  background-color: #f9f9f9;
  border-radius: 4px;
  box-sizing: border-box;
  display: block;
}

.text-placeholder-section.visible {
  display: block;
}

.text-placeholder-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  text-align: center;
}

.text-placeholder-preview {
  width: 100%;
  min-height: 50px;
  padding: 12px;
  margin-bottom: 16px;
  border: 2px solid #333;
  background-color: #fff;
  font-size: 16px;
  font-family: Arial;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  box-sizing: border-box;
}

.text-style-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.style-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.style-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.color-input {
  width: 100%;
  height: 36px;
  border: 1px solid #c8c8c8;
  border-radius: 4px;
  cursor: pointer;
  box-sizing: border-box;
}

.color-input:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.25);
}

.selected-item-summary {
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 6px;
  background: #f3f8ff;
  border: 1px solid #0d6efd;
}

.selected-item-summary .style-label {
  font-size: 13px;
  margin-bottom: 4px;
}

.selected-item-name {
  font-size: 15px;
  font-weight: 600;
  color: #0d6efd;
  text-align: center;
  margin-top: 4px;
}

#selectedIconDisplay {
  text-align: center;
  margin-top: 6px;
  font-size: 26px;
  color: #0d6efd;
}

.e-btn {
  font-weight: 600;
  border-radius: 6px;
}

.e-btn:active:not(:disabled) {
  transform: translateY(0);
}

.e-btn.e-primary {
  background: linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%);
}

.e-btn.e-success {
  background: linear-gradient(135deg, #198754 0%, #157347 100%);
}

/* Create button inside the Custom Toolbar Item section */
.ptc-create-text-btn {
  width: 100%;
  margin-top: 8px;
}

.ptc-section-hint {
  font-size: 13px;
  color: #555;
  margin-top: 8px;
  line-height: 1.45;
  padding: 8px 10px;
  background: #f7faff;
  border-left: 3px solid #0d6efd;
  border-radius: 4px;
}

.selected-item-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  min-height: 44px;
}

.ptc-selected-preview-btn {
  padding: 6px 14px;
  font-weight: 600;
  border-radius: 4px;
  border-style: solid;
  border-width: 1px;
  cursor: default;
}

.ptc-selected-preview-icon-btn {
  width: 40px;
  height: 40px;
  padding: 0;
}

/* Footer action row (Clear / ADD Item) */
.ptc-form-actions {
  display: flex;
  gap: 10px;
  margin-top: 14px;
  align-items: center;
}

.ptc-form-actions #addToolbarButton,
.ptc-form-actions #clearFormButton {
  flex: 1;
  margin-top: 0;
  text-transform: none;
  letter-spacing: normal;
}

.ptc-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 2px;
}

.modal-error-message {
  background: #fff4f4;
  color: #b42318;
  border: 1px solid #f5b3ae;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.modal-preview-section {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6f8fb;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 6px;
}

.ptc-preview-btn {
  font-weight: 600;
  cursor: default;
  transition: all 0.15s ease;
}

.ptc-row {
  display: flex;
  gap: 12px;
  width: 100%;
}

.ptc-row.two-col .style-group {
  flex: 1;
}

.ptc-row.three-col .style-group {
  flex: 1;
  min-width: 0;
}

.ptc-properties-header {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-top: 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid #ececec;
}

.ptc-color-cell {
  align-items: stretch;
  min-width: 0;
}

.ptc-color-cell .dropdown-label {
  white-space: nowrap;
  font-size: 13px;
}

.ptc-color-cell .e-colorpicker-wrapper {
  width: 80px;
  min-width: 80px;
  height: 36px;
}

.ptc-color-cell .e-colorpicker-wrapper .e-split-btn-wrapper {
  width: 100%;
}

.ptc-color-hex {
  font-size: 12px;
  color: #555;
  margin-top: 4px;
  font-family: 'Courier New', Courier, monospace;
  text-align: left;
}

/* Dialog styling */
.e-dialog.simple-text-dialog .e-dlg-header {
  font-size: 16px;
  font-weight: 600;
  color: #222;
  padding: 14px 18px;
}

.e-dialog.simple-text-dialog .e-dlg-content {
  padding: 14px 18px;
}

.e-dialog.simple-text-dialog .e-dlg-footer-content {
  padding: 12px 18px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  width: 100%;
}

/* Icon grid (inside icon dialog) */
.ptc-icon-preview {
  margin-bottom: 4px;
}

.ptc-icon-preview .e-icons {
  font-size: 44px;
  color: #0d6efd;
}

.ptc-icon-section-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-top: 6px;
  margin-bottom: 6px;
}

.ptc-icon-grid-wrap {
  border: 1px solid #d7d7d7;
  border-radius: 4px;
  padding: 8px;
  background-color: #fafafa;
  max-height: 220px;
  overflow-y: auto;
}

.ptc-icon-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.ptc-icon-grid-item {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #d7d7d7;
  background-color: #fff;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 28px;
  color: #333;
}

.ptc-icon-grid-item:hover {
  background-color: #f0f8ff;
  border-color: #0d6efd;
  transform: scale(1.05);
}

.ptc-icon-grid-item.selected {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: #fff;
  box-shadow: 0 2px 8px rgba(13, 110, 253, 0.3);
}

@media screen and (min-width: 801px) {
  .sample-container {
    flex-direction: row;
    align-items: flex-start;
    gap: 24px;
  }

  .viewer-section {
    flex: 0 0 70%;
    max-width: 70%;
  }

  .property-section {
    flex: 0 0 30%;
    max-width: 23%;
  }
}

@media screen and (max-width: 800px) {
  .viewer-section {
    order: 1;
    width: 100%;
  }

  .property-section {
    order: 2;
    width: 100%;
    padding: 0 16px;
  }

  .toolbar-dropdown {
    width: 100%;
  }

  #customizeToolbar {
    width: 100%;
  }

  .add-item-dropdowns {
    flex-direction: column;
    gap: 16px;
  }

  .dropdown-group {
    width: 100%;
  }

  .text-customization-container {
    flex-direction: column;
    gap: 16px;
  }

  .text-table-section {
    width: 100%;
  }

  .text-placeholder-section {
    width: 100%;
  }

  #primaryToolbarViewer {
    height: 500px !important;
  }

  .ptc-color-palette {
    left: auto;
    right: 0;
    max-width: calc(100vw - 40px);
  }
}
</style>

<script>
import {
  PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView,
  Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer
} from '@syncfusion/ej2-vue-pdfviewer';
import { ColorPickerComponent, TextBoxComponent, NumericTextBoxComponent } from '@syncfusion/ej2-vue-inputs';
import { DialogComponent } from '@syncfusion/ej2-vue-popups';
import { PdfDocument, PdfBitmap } from '@syncfusion/ej2-pdf';

export default {
  name: 'PrimaryToolbarCustomization',
  components: {
    'ejs-pdfviewer': PdfViewerComponent,
    'ejs-colorpicker': ColorPickerComponent,
    'ejs-textbox': TextBoxComponent,
    'ejs-numerictextbox': NumericTextBoxComponent,
    'ejs-dialog': DialogComponent
  },
  provide: {
    PdfViewer: [
      Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView,
      Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer
    ]
  },
  data: function () {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/24.1.41/dist/ej2-pdfviewer-lib',
      showNotificationDialog: false,
      // Built-in selectable toolbar items
      defaultSelectedToolbarItems: [
        'OpenOption', 'PageNavigationTool', 'MagnificationTool',
        'AnnotationEditTool', 'SearchOption', 'PrintOption', 'DownloadOption'
      ],
      toolbarItemOptions: [
        { value: 'OpenOption', label: 'Open' },
        { value: 'PageNavigationTool', label: 'Previous Page / Next Page / Page Number' },
        { value: 'MagnificationTool', label: 'Zoom In / Zoom Out' },
        { value: 'AnnotationEditTool', label: 'Edit Annotation' },
        { value: 'SearchOption', label: 'Text Search' },
        { value: 'PrintOption', label: 'Print' },
        { value: 'DownloadOption', label: 'Download' }
      ],
      apiOptions: [
        { value: 'lockPdf', label: 'Lock Annotation' },
        { value: 'flattenPdf', label: 'Flatten PDF' },
        { value: 'addWatermark', label: 'Add Watermark' }
      ],
      // Selection state
      selectedToolbarItems: [
        'OpenOption', 'PageNavigationTool', 'MagnificationTool',
        'AnnotationEditTool', 'SearchOption', 'PrintOption', 'DownloadOption'
      ],
      // Toolbar settings - dynamic
      toolbarSettings: {
        showTooltip: true,
        toolbarItems: [
          'OpenOption', 'PageNavigationTool', 'MagnificationTool',
          'AnnotationEditTool', 'SearchOption', 'PrintOption', 'DownloadOption'
        ]
      },
      // Custom toolbar items state
      customToolItems: [],
      customButtonMappings: {},
      // Pending state for the custom button form
      pendingButton: null,
      pendingApi: '',
      pendingItemType: '',
      selectedIcon: 'e-edit',
      availableIcons: [
        'e-export-pdf', 'e-header', 'e-protect-sheet', 'e-paste-text-only',
        'e-show-hide-panel', 'e-filter-clear', 'e-edit', 'e-comment-show',
        'e-print-layout', 'e-link-remove', 'e-break-page', 'e-bookmark',
        'e-password', 'e-timeline-today', 'e-text-alternative', 'e-more-vertical-1'
      ],
      // Dropdown state
      isDropdownOpen: false,
      // Modal state
      showTextModal: false,
      showIconModal: false,
      textLabel: '',
      textFontSize: 14,
      textFontColor: '#ffffff',
      textBgColor: '#0d6efd',
      textBorderColor: '#000000',
      popupError: ''
    };
  },
  computed: {
    isAllSelected: function () {
      return this.selectedToolbarItems.length === this.toolbarItemOptions.length;
    },
    isIndeterminate: function () {
      return this.selectedToolbarItems.length > 0 && this.selectedToolbarItems.length < this.toolbarItemOptions.length;
    },
    textPreviewStyle: function () {
      return {
        fontSize: (this.textFontSize || 14) + 'px',
        color: this.textFontColor || '#ffffff',
        backgroundColor: this.textBgColor || '#0d6efd',
        border: '2px solid ' + (this.textBorderColor || '#000000'),
        padding: '10px 22px',
        fontWeight: '600',
        cursor: 'default',
        borderRadius: '4px'
      };
    },
    pendingTextPreviewStyle: function () {
      var styles = (this.pendingButton && this.pendingButton.styles) || {};
      return {
        fontSize: (styles.fontSize || 14) + 'px',
        color: styles.fontColor || '#ffffff',
        backgroundColor: styles.backgroundColor || '#0d6efd',
        borderColor: styles.borderColor || '#000000'
      };
    }
  },
  watch: {
    // Reset pending button when item type changes
    pendingItemType: function (newVal, oldVal) {
      if (newVal !== oldVal) {
        this.pendingButton = null;
      }
    }
  },
  mounted: function () {
    // Close the dropdown when clicking outside
    this._onDocClick = this.handleDocumentClick.bind(this);
    document.addEventListener('click', this._onDocClick);
  },
  beforeUnmount: function () {
    document.removeEventListener('click', this._onDocClick);
  },
  beforeDestroy: function () {
    document.removeEventListener('click', this._onDocClick);
  },
  methods: {
    getViewer: function () {
      return this.$refs.primaryToolbarViewer ? this.$refs.primaryToolbarViewer.ej2Instances : null;
    },
    handleDocumentClick: function (event) {
      var target = event.target;
      var wrapper = target && target.closest ? target.closest('.toolbar-dropdown') : null;
      if (!wrapper) {
        this.isDropdownOpen = false;
      }
    },
    toggleToolbarDropdown: function () {
      this.isDropdownOpen = !this.isDropdownOpen;
    },
    isToolbarItemSelected: function (value) {
      return this.selectedToolbarItems.indexOf(value) !== -1;
    },
    onToolbarItemChange: function (value) {
      var index = this.selectedToolbarItems.indexOf(value);
      if (index > -1) {
        this.selectedToolbarItems = this.selectedToolbarItems.filter(function (item) {
          return item !== value;
        });
      } else {
        this.selectedToolbarItems = this.selectedToolbarItems.concat([value]);
      }
    },
    onSelectAllChange: function (event) {
      var checked = event && event.target ? event.target.checked : false;
      if (checked) {
        this.selectedToolbarItems = this.toolbarItemOptions.map(function (option) {
          return option.value;
        });
      } else {
        this.selectedToolbarItems = [];
      }
    },
    updatePrimaryToolbar: function () {
      var viewer = this.getViewer();
      if (!viewer) { return; }
      viewer.toolbarSettings = {
        showTooltip: true,
        toolbarItems: this.customToolItems.concat(this.selectedToolbarItems.slice())
      };
      if (typeof viewer.dataBind === 'function') {
        viewer.dataBind();
      } else if (typeof viewer.refresh === 'function') {
        viewer.refresh();
      }
    },
    openTextModal: function () {
      this.resetTextModalState();
      this.showTextModal = true;
    },
    closeTextModal: function () {
      this.showTextModal = false;
      this.resetTextModalState();
    },
    openIconModal: function () {
      this.popupError = '';
      this.showIconModal = true;
    },
    closeIconModal: function () {
      this.showIconModal = false;
      this.popupError = '';
    },
    resetTextModalState: function () {
      this.textLabel = '';
      this.textFontSize = 14;
      this.textFontColor = '#ffffff';
      this.textBgColor = '#0d6efd';
      this.textBorderColor = '#000000';
      this.popupError = '';
    },
    onTextLabelInput: function (args) {
      this.textLabel = this.getEventValue(args);
      if (this.popupError) {
        this.popupError = '';
      }
    },
    onTextLabelChange: function (args) {
      this.textLabel = this.getEventValue(args);
      if (this.popupError) {
        this.popupError = '';
      }
    },
    onTextLabelKeydown: function (event) {
      if (event && event.key === 'Enter') {
        event.preventDefault();
        this.createPendingTextButton();
      }
    },
    getEventValue: function (args) {
      if (!args) { return ''; }
      if (args.value !== undefined && args.value !== null) {
        return String(args.value);
      }
      if (args.target && args.target.value !== undefined) {
        return String(args.target.value);
      }
      return '';
    },
    onFontSizeChange: function (args) {
      var nextValue = args && typeof args === 'object' && 'value' in args ? args.value : args;
      var next = Math.max(8, Number(nextValue) || 14);
      this.textFontSize = next;
    },
    onColorChange: function (kind, args) {
      var nextValue = '';
      if (args && args.value !== undefined && args.value !== null) {
        var raw = args.value;
        nextValue = raw && raw.hex ? String(raw.hex) : String(raw);
      } else if (args && args.currentValue) {
        nextValue = args.currentValue.hex || args.currentValue.value || String(args.currentValue);
      } else if (args && args.target && args.target.value) {
        nextValue = args.target.value;
      }
      if (!nextValue) { return; }
      if (kind === 'fontColor') {
        this.textFontColor = nextValue;
      } else if (kind === 'bgColor') {
        this.textBgColor = nextValue;
      } else {
        this.textBorderColor = nextValue;
      }
    },
    handleIconClick: function (iconClass) {
      this.selectedIcon = iconClass;
      this.pendingButton = { type: 'icon', icon: iconClass };
    },
    createPendingIconButton: function () {
      if (!this.selectedIcon) {
        this.popupError = 'Please select an icon.';
        return;
      }
      this.popupError = '';
      this.pendingButton = { type: 'icon', icon: this.selectedIcon };
      this.showIconModal = false;
    },
    createPendingTextButton: function () {
      // Read live DOM value as a fallback (covers cases where the latest keystroke
      // has not been pushed into the component state yet).
      var liveInput = document.getElementById('buttonNameInput');
      var liveLabel = ((liveInput && liveInput.value) || this.textLabel || '').trim();
      if (liveLabel !== this.textLabel) {
        this.textLabel = liveLabel;
      }
      if (!liveLabel) {
        this.popupError = 'Please enter Button Name.';
        return;
      }
      this.popupError = '';
      this.pendingButton = {
        type: 'text',
        text: liveLabel,
        styles: {
          fontSize: this.textFontSize,
          fontColor: this.textFontColor,
          backgroundColor: this.textBgColor,
          borderColor: this.textBorderColor
        }
      };
      this.showTextModal = false;
      this.resetTextModalState();
    },
    clearForm: function () {
      this.pendingItemType = '';
      this.pendingButton = null;
      this.pendingApi = '';
      this.selectedIcon = 'e-edit';
      this.popupError = '';
      this.showTextModal = false;
      this.showIconModal = false;
    },
    showNotification: function (message) {
      var viewer = this.getViewer();
      if (viewer && typeof viewer.showNotificationPopup === 'function') {
        viewer.showNotificationPopup(message);
      } else {
        alert(message);
      }
    },
    addToolbarButton: function () {
      var type = this.pendingItemType;
      var apiDropdownValue = this.pendingApi;
      var workingButton = this.pendingButton;
      if (type === 'icon') {
        if (!workingButton || workingButton.type !== 'icon') {
          workingButton = { type: 'icon', icon: this.selectedIcon };
        } else {
          workingButton = Object.assign({}, workingButton, { icon: this.selectedIcon });
        }
      }
      var noButton = !workingButton;
      var noApi = !apiDropdownValue;
      if (noButton && noApi) {
        this.showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
        return;
      }
      if (noButton) {
        this.showNotification('Please create a button before adding.');
        return;
      }
      if (type === 'icon' && (!workingButton || !workingButton.icon)) {
        this.showNotification('Please select an icon.');
        return;
      }
      if (type === 'text' && (!workingButton || !workingButton.text)) {
        this.showNotification('Please create a text button.');
        return;
      }
      if (noApi) {
        this.showNotification('Please select an API Action.');
        return;
      }
      var button = workingButton;
      var apiOption = this.apiOptions.find(function (option) {
        return option.value === apiDropdownValue;
      });
      var apiLabel = apiOption ? apiOption.label : '';
      var newMappings = Object.assign({}, this.customButtonMappings);
      var uniqueId;
      var item;
      if (button.type === 'text') {
        uniqueId = this.generateUniqueId('customButton');
        var styles = button.styles || {};
        item = {
          id: uniqueId,
          type: 'text',
          text: button.text,
          tooltipText: apiLabel,
          cssClass: uniqueId,
          align: 'right'
        };
        var css = '.' + uniqueId + '{' +
          'background:' + (styles.backgroundColor || '#0d6efd') + ';' +
          'color:' + (styles.fontColor || '#ffffff') + ';' +
          'font-size:' + (styles.fontSize || 14) + 'px;' +
          'border:1px solid ' + (styles.borderColor || '#000000') + ';' +
          '}';
        this.injectStyleTag(css);
      } else {
        uniqueId = this.generateUniqueId('iconButton');
        var iconClass = button.icon || '';
        var prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : 'e-icons ' + iconClass;
        item = {
          id: uniqueId,
          prefixIcon: prefixIcon,
          tooltipText: apiLabel,
          align: 'right'
        };
      }
      newMappings[uniqueId] = apiDropdownValue;
      this.customToolItems = this.customToolItems.concat([item]);
      this.customButtonMappings = newMappings;
      this.pendingButton = null;
      this.pendingApi = '';
      this.updatePrimaryToolbar();
      this.showNotification('Custom toolbar button added successfully.');
    },
    injectStyleTag: function (css) {
      var styleTag = document.createElement('style');
      styleTag.innerHTML = css;
      document.head.appendChild(styleTag);
    },
    generateUniqueId: function (prefix) {
      return prefix + '_' + (this.customToolItems.length + 1) + '_' + Date.now();
    },
    toolbarClick: function (args) {
      this.executeMappedApi(args);
    },
    executeMappedApi: function (args) {
      if (!args || !args.item || !args.item.id) { return; }
      var mapped = this.customButtonMappings[args.item.id];
      var handler = mapped && this[mapped];
      if (typeof handler === 'function') {
        try {
          handler.call(this);
        } catch (err) {
          // Silently fail to prevent unmapped items from breaking the viewer
        }
      }
    },
    onFileChange: function (args) {
      var uploadedFiles = args.target.files;
      if (uploadedFiles && uploadedFiles[0]) {
        var uploadedFile = uploadedFiles[0];
        var self = this;
        var reader = new FileReader();
        reader.readAsDataURL(uploadedFile);
        reader.onload = function (e) {
          var viewer = self.getViewer();
          if (!viewer) { return; }
          viewer.load(e.currentTarget.result, null);
          viewer.downloadFileName = uploadedFile.name;
        };
      }
    },
    // ---- Mapped PDF APIs (lock, flatten, watermark) ------------------------
    lockPdf: function () {
      var viewer = this.getViewer();
      if (!viewer) { return; }
      viewer.annotationSettings = {
        isLock: true,
        allowedInteractions: ['None']
      };
      var annotations = viewer.annotationCollection;
      if (annotations && typeof annotations.forEach === 'function') {
        annotations.forEach(function (annotation) {
          annotation.annotationSettings = { isLock: true };
          if (viewer.annotation && typeof viewer.annotation.editAnnotation === 'function') {
            viewer.annotation.editAnnotation(annotation);
          }
        });
      }
      if (viewer.formFieldCollections && typeof viewer.formFieldCollections.forEach === 'function') {
        viewer.formFieldCollections.forEach(function (field) {
          if (viewer.formDesignerModule && typeof viewer.formDesignerModule.updateFormField === 'function') {
            viewer.formDesignerModule.updateFormField(field, { isReadOnly: true });
          }
        });
      }
      viewer.isFormDesignerToolbarVisible = false;
      if (viewer.toolbarModule && typeof viewer.toolbarModule.showAnnotationToolbar === 'function') {
        viewer.toolbarModule.showAnnotationToolbar(false);
      }
    },
    flattenPdf: function () {
      var viewer = this.getViewer();
      if (!viewer || typeof viewer.saveAsBlob !== 'function') { return; }
      viewer.saveAsBlob().then(function (value) {
        var data = value;
        var reader = new FileReader();
        reader.readAsDataURL(data);
        reader.onload = function () {
          var base64data = reader.result;
          var document = new PdfDocument(base64data.split(',')[1]);
          // Flatten PDF annotations and form fields.
          document.flatten = true;
          // Save the document.
          var flattened = document.save();
          // Destroy the document.
          document.destroy();
          viewer.load(flattened);
        };
      });
    },
    addWatermark: function () {
      var viewer = this.getViewer();
      if (!viewer || typeof viewer.saveAsBlob !== 'function') { return; }
      var self = this;
      viewer.saveAsBlob().then(function (value) {
        var reader = new FileReader();
        reader.readAsDataURL(value);
        reader.onload = function () {
          try {
            var base64data = reader.result;
            var dataBytes = base64data.split(',');
            if (!dataBytes || dataBytes.length < 2) { return; }
            var loadedDocument = new PdfDocument(dataBytes[1]);
            if (!loadedDocument || loadedDocument.pageCount === 0) { return; }
            
            var watermarkLabel = (viewer && viewer.fileName)
              ? viewer.fileName.replace(/\.pdf$/i, '')
              : 'CONFIDENTIAL';

            var firstPage = loadedDocument.getPage(0);
            if (!firstPage || !firstPage.size || !firstPage.size.width || !firstPage.size.height) { return; }
            
            var imageDataUrl = self.createTileImageDataUrl(watermarkLabel, {
              width: firstPage.size.width,
              height: firstPage.size.height
            });
            if (!imageDataUrl) { return; }
            
            var base64Image = imageDataUrl.split(',')[1];
            if (!base64Image) { return; }
            
            var bitmap = new PdfBitmap(base64Image);
            for (var i = 0; i < loadedDocument.pageCount; i++) {
              var page = loadedDocument.getPage(i);
              if (!page || !page.graphics) { continue; }
              var pageGraphics = page.graphics;
              var state = pageGraphics.save();
              pageGraphics.setTransparency(0.3);
              pageGraphics.drawImage(bitmap, {
                x: 0, y: 0,
                width: page.size.width, height: page.size.height
              });
              pageGraphics.restore(state);
            }
            var watermarked = loadedDocument.save();
            loadedDocument.destroy();
            if (watermarked && viewer) {
              viewer.load(watermarked);
            }
          } catch (err) {
            console.error('Watermark operation failed:', err);
          }
        };
      }).catch(function (err) {
        console.error('saveAsBlob failed:', err);
      });
    },
    createTileImageDataUrl: function (label, pageSize) {
      var canvas = document.createElement('canvas');
      canvas.width = pageSize.width;
      canvas.height = pageSize.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) { return canvas.toDataURL(); }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var text = label || 'CONFIDENTIAL';
      var fontSize = Math.min(canvas.width, canvas.height) * 0.06;
      ctx.font = 'bold ' + fontSize + 'px Arial';
      ctx.fillStyle = 'rgba(255, 0, 0, 1)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.3;
      var textWidth = ctx.measureText(text).width;
      var textHeight = fontSize;
      var padding = Math.min(canvas.width, canvas.height) * 0.1;
      var spacingX = textWidth + padding;
      var spacingY = textHeight + padding;
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 4);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
      for (var y = -canvas.height; y < canvas.height * 2; y += spacingY) {
        for (var x = -canvas.width; x < canvas.width * 2; x += spacingX) {
          ctx.fillText(text, x, y);
        }
      }
      return canvas.toDataURL();
    }
  }
};
</script>