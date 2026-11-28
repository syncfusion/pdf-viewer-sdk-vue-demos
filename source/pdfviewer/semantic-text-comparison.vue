<template>
    <div class="control-section text-comparison" :class="{ 'mobile-uploaders-open': showUploaders }">
        <button ref="mobileUploadBtn" class="e-btn text-comparison-mobile-upload-btn" type="button"
            @click="setUploadersVisibility(true)">
            <span class="e-icons e-upload e-upload-1"></span>Upload files
        </button>

        <div class="text-comparison-uploaders-section" ref="uploadersSection">
            <div class="text-comparison-mobile-upload-header">
                <button ref="mobileCloseBtn" class="e-btn e-icon-btn text-comparison-mobile-close-btn" type="button"
                    aria-label="Close file uploaders" @click="setUploadersVisibility(false)">
                    <span class="e-icons e-close"></span>
                </button>
                <span>Upload files</span>
            </div>

            <div class="text-comparison-uploader" id="originalDropArea">
                <div class="text-comparison-uploader-content">
                    <div class="text-comparison-uploader-top-row">
                        <button ref="originalFileButton" class="e-btn e-outline text-comparison-file-button"
                            type="button" @click="openUploader('original')">Choose file</button>
                        <span class="text-comparison-uploader-title">Original Document</span>
                    </div>
                    <div class="text-comparison-uploader-file-row">
                        <span class="text-comparison-uploader-filename" id="originalFileName">{{ originalFileLabel }}</span>
                        <input ref="originalFileUploader" type="file" name="UploadFiles" id="originalFileUploader"
                            class="text-comparison-file-input" />
                        <button ref="originalRemoveBtn" class="e-btn e-lib e-icon-btn text-comparison-remove-btn"
                            type="button" aria-label="Remove original PDF" title="Remove file"
                            :style="{ display: originalFile ? 'inline-flex' : 'none' }" @click="removeFile(true)">
                            <span class="e-icons e-trash"></span>
                        </button>
                    </div>
                </div>
            </div>

            <div class="text-comparison-uploader" id="modifiedDropArea">
                <div class="text-comparison-uploader-content">
                    <div class="text-comparison-uploader-top-row">
                        <button ref="modifiedFileButton" class="e-btn e-outline text-comparison-file-button"
                            type="button" @click="openUploader('modified')">Choose file</button>
                        <span class="text-comparison-uploader-title">Modified Document</span>
                    </div>
                    <div class="text-comparison-uploader-file-row">
                        <span class="text-comparison-uploader-filename" id="modifiedFileName">{{ modifiedFileLabel }}</span>
                        <input ref="modifiedFileUploader" type="file" name="UploadFiles" id="modifiedFileUploader"
                            class="text-comparison-file-input" />
                        <button ref="modifiedRemoveBtn" class="e-btn e-lib e-icon-btn text-comparison-remove-btn"
                            type="button" aria-label="Remove modified PDF" title="Remove file"
                            :style="{ display: modifiedFile ? 'inline-flex' : 'none' }" @click="removeFile(false)">
                            <span class="e-icons e-trash"></span>
                        </button>
                    </div>
                </div>
            </div>

            <button ref="compareBtn" class="e-btn e-primary text-comparison-compare-btn" type="button"
                :disabled="!canCompare" @click="handleCompare">Compare</button>
        </div>

        <div id="container">
            <div id="comparer-container" style="width: 100%; height: calc(100vh - 330px);"></div>
        </div>

        <div id="action-description">
            <p>This sample showcases the <strong>Semantic Text Comparison</strong> feature of the PDF Viewer component,
                enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides
                an intuitive interface with synchronized viewers and a differences panel for efficient document
                comparison.</p>
        </div>

        <div id="description">
            <p>This sample demonstrates the pdf comparison, which enables side-by-side semantic text comparison of two PDF documents. Differences are categorized as added, deleted, or replaced, 
            and are highlighted directly in the synchronized viewers with a consolidated differences panel for efficient navigation.</p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Side-by-side comparison of original and modified PDF documents</li>
                <li>Synchronized viewers for simultaneous navigation, zoom, and scroll of both documents</li>
                <li>Differences panel listing all detected differences categorized as added, deleted, or replaced</li>
                <li>Intelligent, color-coded highlighting of textual differences within the documents</li>
            </ul>
            
            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/getting-started">Getting Started</a></li>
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
import { Button } from '@syncfusion/ej2-buttons';
import { Uploader } from '@syncfusion/ej2-inputs';
import { PdfComparer, PdfViewer } from '@syncfusion/ej2-pdfviewer';

const DEFAULT_ORIGINAL_DOC = 'https://cdn.syncfusion.com/content/pdf/original-document.pdf';
const DEFAULT_MODIFIED_DOC = 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf';
const RESOURCE_URL = 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib';

export default {
    data: function () {
        return {
            originalFile: null,
            modifiedFile: null,
            originalFilePath: DEFAULT_ORIGINAL_DOC,
            modifiedFilePath: DEFAULT_MODIFIED_DOC,
            showUploaders: false,
            pdfComparer: null,
            originalUrl: null,
            modifiedUrl: null
        };
    },
    computed: {
        canCompare: function () {
            return !!(this.originalFile && this.modifiedFile);
        },
        originalFileLabel: function () {
            return this.originalFile ? this.formatFileLabel(this.originalFile) : 'Supported document: PDF';
        },
        modifiedFileLabel: function () {
            return this.modifiedFile ? this.formatFileLabel(this.modifiedFile) : 'Supported document: PDF';
        }
    },
    mounted: function () {
        this.originalButton = new Button({});
        this.originalButton.appendTo(this.$refs.originalFileButton);

        this.modifiedButton = new Button({});
        this.modifiedButton.appendTo(this.$refs.modifiedFileButton);

        this.originalRemoveButton = new Button({});
        this.originalRemoveButton.appendTo(this.$refs.originalRemoveBtn);

        this.modifiedRemoveButton = new Button({});
        this.modifiedRemoveButton.appendTo(this.$refs.modifiedRemoveBtn);

        this.mobileUploadButton = new Button({});
        this.mobileUploadButton.appendTo(this.$refs.mobileUploadBtn);

        this.mobileCloseButton = new Button({});
        this.mobileCloseButton.appendTo(this.$refs.mobileCloseBtn);

        this.compareButton = new Button({ isPrimary: true, disabled: true });
        this.compareButton.appendTo(this.$refs.compareBtn);

        var self = this;
        this.originalUploader = new Uploader({
            dropArea: document.getElementById('originalDropArea'),
            multiple: false,
            allowedExtensions: '.pdf',
            selected: function (args) { self.handleFileChange(args, true); }
        });
        this.originalUploader.appendTo(this.$refs.originalFileUploader);

        this.modifiedUploader = new Uploader({
            dropArea: document.getElementById('modifiedDropArea'),
            multiple: false,
            allowedExtensions: '.pdf',
            selected: function (args) { self.handleFileChange(args, false); }
        });
        this.modifiedUploader.appendTo(this.$refs.modifiedFileUploader);

        this.updateCompareButton();
        this.$nextTick(function () {
            self.initializeComparer();
        });
    },
    beforeUnmount: function () {
        if (this.pdfComparer && typeof this.pdfComparer.destroy === 'function') {
            this.pdfComparer.destroy();
        }
        this.disposeObjectUrl(true);
        this.disposeObjectUrl(false);
    },
    methods: {
        formatFileLabel: function (file) {
            return file.name + ' (' + Math.round(file.size / 1024) + ' KB)';
        },
        disposeObjectUrl: function (isOriginal) {
            var url = isOriginal ? this.originalUrl : this.modifiedUrl;
            if (url) {
                URL.revokeObjectURL(url);
            }
            if (isOriginal) {
                this.originalUrl = null;
            } else {
                this.modifiedUrl = null;
            }
        },
        handleFileChange: function (args, isOriginal) {
            var fileData = args.filesData && args.filesData[0];
            var file = fileData ? fileData.rawFile : null;
            if (!file) {
                return;
            }

            if (!file.name.toLowerCase().endsWith('.pdf')) {
                alert('Please select a valid PDF file.');
                (isOriginal ? this.originalUploader : this.modifiedUploader).clearAll();
                return;
            }

            this.disposeObjectUrl(isOriginal);
            var fileUrl = URL.createObjectURL(file);

            if (isOriginal) {
                this.originalFile = file;
                this.originalFilePath = fileUrl;
                this.originalUrl = fileUrl;
            } else {
                this.modifiedFile = file;
                this.modifiedFilePath = fileUrl;
                this.modifiedUrl = fileUrl;
            }
            this.updateCompareButton();
        },
        openUploader: function (type) {
            var uploader = type === 'original' ? this.originalUploader : this.modifiedUploader;
            if (uploader && uploader.element) {
                uploader.element.click();
            }
        },
        handleCompare: function () {
            if (!this.originalFile || !this.modifiedFile) {
                alert('Please select both Original and Modified PDF files before comparing.');
                return;
            }

            this.showUploaders = false;
            try {
                if (this.pdfComparer && typeof this.pdfComparer.compare === 'function') {
                    this.pdfComparer.compare(this.originalFilePath, this.modifiedFilePath);
                }
            } catch (error) {
                console.error('Error comparing documents:', error);
                alert('Error comparing the PDF documents. Please try again.');
            }
        },
        setUploadersVisibility: function (show) {
            this.showUploaders = show;
        },
        removeFile: function (isOriginal) {
            this.disposeObjectUrl(isOriginal);
            if (isOriginal) {
                this.originalFile = null;
                this.originalFilePath = DEFAULT_ORIGINAL_DOC;
            } else {
                this.modifiedFile = null;
                this.modifiedFilePath = DEFAULT_MODIFIED_DOC;
                if (this.modifiedUploader) {
                    this.modifiedUploader.clearAll();
                }
            }
            if (isOriginal && this.originalUploader) {
                this.originalUploader.clearAll();
            }
            this.updateCompareButton();
        },
        updateCompareButton: function () {
            if (this.compareButton) {
                this.compareButton.disabled = !this.canCompare;
                this.compareButton.dataBind();
            }
        },
        initializeComparer: function () {
            var container = document.getElementById('comparer-container');
            if (!container) {
                console.error('Container element not found');
                return;
            }

            try {
                if (this.pdfComparer && typeof this.pdfComparer.destroy === 'function') {
                    this.pdfComparer.destroy();
                }

                container.style.width = '100%';
                container.style.height = '640px';
                PdfViewer.prototype.isVue3 = true;

                this.pdfComparer = new PdfComparer({
                    originalDocumentPath: this.originalFilePath,
                    modifiedDocumentPath: this.modifiedFilePath,
                    resourceUrl: RESOURCE_URL,
                    comparisonOptions: {
                                        beforeColor: '#FF0000',
                                        afterColor: '#00FF00',
                                        beforeColorOpacity: 0.4,
                                        afterColorOpacity: 0.4,
                                        enableHighlights: true
                                        },
                    enableDifferencePanel: true,
                    enableSyncScrolling: true
                });
                this.pdfComparer.isVue = true;
                this.pdfComparer.isVue3 = true;
                this.pdfComparer.appendTo('#comparer-container');
            } catch (error) {
                console.error('Error initializing PdfComparer:', error);
            }
        }
    }
};
</script>

<style>
    #container {
        width: 100%;
        overflow: auto;
        background: #fff;
    }

    .text-comparison-mobile-upload-btn,
    .text-comparison-mobile-upload-header,
    .text-comparison-mobile-close-btn {
        display: none;
    }

    .text-comparison .text-comparison-file-row .e-upload {
        display: none !important;
    }

    .text-comparison .text-comparison-uploader-top-row .e-upload {
        display: none !important;
    }

    .text-comparison .text-comparison-file-input {
        display: none !important;
    }

    .text-comparison .e-upload,
    .text-comparison .e-file-select-wrap,
    .text-comparison .e-drop-text {
        display: none !important;
    }

    .text-comparison .text-comparison-uploaders-section {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 180px;
        gap: 18px;
        padding: 16px;
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        margin-bottom: 20px;
        align-items: center;
        background: #fff;
    }

    .text-comparison .text-comparison-uploader {
        min-height: 70px;
        padding: 14px;
        border: 1px dashed #d8d8d8;
        border-radius: 4px;
        background: #fff;
    }

    .text-comparison .text-comparison-uploader-top-row {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .text-comparison .text-comparison-file-button {
        min-width: 100px;
        height: 28px;
        padding: 0 12px;
        font-size: 13px;
        font-weight: 400;
    }

    .text-comparison .text-comparison-uploader-title {
        font-size: 13px;
        font-weight: 600;
    }

    .text-comparison .text-comparison-uploader-file-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 12px;
        min-height: 24px;
    }

    .text-comparison .text-comparison-uploader-filename {
        color: #666;
        font-size: 12px;
    }

    .text-comparison .text-comparison-remove-btn {
        margin-left: auto;
        padding: 4px 8px;
        border: none;
    }

    .text-comparison .text-comparison-remove-btn .e-trash {
        color: #666;
        transition: color 0.2s ease;
    }

    .text-comparison .text-comparison-remove-btn:hover,
    .text-comparison .text-comparison-remove-btn:focus {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
    }

    .text-comparison .text-comparison-remove-btn:hover .e-trash,
    .text-comparison .text-comparison-remove-btn:focus .e-trash {
        color: #d32f2f !important;
    }

    .text-comparison .text-comparison-remove-btn:active .e-trash {
        color: #b71c1c !important;
    }

    .text-comparison #pdf-comparer-panel .e-panel-sidebar,
    .text-comparison #pdf-comparer-panel .difference-panel-sidebar,
    .text-comparison .e-panel-sidebar,
    .text-comparison .difference-panel-sidebar {
        display: none !important;
    }

    .text-comparison #pdf-comparer-panel .e-panel-sidebar,
    .text-comparison #pdf-comparer-panel .difference-panel-sidebar,
    .text-comparison .e-panel-sidebar,
    .text-comparison .difference-panel-sidebar {
        display: none !important;
    }

    #comparer-container {
        width: 100%;
        height: 640px;
        overflow: hidden;
        display: block;
    }

    #pdf-comparer-wrapper {
        display: grid;
        grid-template-columns: 40% 40% 20%;
        grid-template-rows: 50px minmax(0, 1fr);
        width: 100%;
        height: 100%;
    }

    #pdf-comparer-wrapper.e-pv-desktop-layout {
        display: grid;
        grid-template-columns: 40% 40% 20%;
        grid-template-rows: 50px minmax(0, 1fr);
        width: 100%;
        height: 100%;
    }

    #pdf-comparer-wrapper .e-pv-pdf-comparer-header {
        display: flex;
        align-items: center;
        padding: 0 10px;
        background: #0f6cbd;
        border-right: 2px solid #fff;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
    }

    #pdf-comparer-wrapper .e-pv-pdf-comparer-header-left,
    #pdf-comparer-wrapper .e-pv-pdf-comparer-header-right {
        background: #0f6cbd;
        color: #fff;
        display: flex;
        align-items: center;
        padding: 0 10px;
        font-size: 14px;
        font-weight: 600;
        border-right: 2px solid #fff;
    }

    #pdf-comparer-wrapper .e-pv-pdf-comparer-header-panel {
        background: #0f6cbd;
        color: #fff;
        display: flex;
        align-items: center;
        padding: 0 10px;
        font-size: 14px;
        font-weight: 600;
        border-right: none;
    }

    #pdf-comparer-wrapper .e-pv-pdf-comparer-header-panel::after {
        
        font-size: 14px;
    }

    #pdf-comparer-wrapper #pdf-comparer-left,
    #pdf-comparer-wrapper #pdf-comparer-right,
    #pdf-comparer-wrapper #pdf-comparer-panel {
        min-width: 0;
        min-height: 0;
        overflow: hidden;
    }

    #pdf-comparer-wrapper #pdf-comparer-left,
    #pdf-comparer-wrapper #pdf-comparer-right {
        border-right: 2px solid #fff;
    }

    #pdf-comparer-wrapper #pdf-comparer-panel {
        border-right: none;
    }

    #pdf-comparer-left,
    #pdf-comparer-left > div,
    .original-viewer,
    .text-comparison-original-region,
    #pdf-comparer-right,
    #pdf-comparer-right > div,
    .modified-viewer,
    .text-comparison-modified-region {
        height: 100%;
        overflow: hidden;
        width: 100%;
    }

    /* Difference Panel */
    #pdf-comparer-panel,
    #pdf-comparer-panel > div,
    .difference-panel,
    .text-comparison-difference-region {
        height: 100%;
        overflow: hidden;
        background: #f7f7f7;
        width: 100%;
    }


    .text-comparison-scroll-region {
        overflow-y: auto !important;
        overflow-x: hidden !important;
        scrollbar-width: thin;
        scrollbar-color: #868585 #f1f1f1;
    }

    .text-comparison .e-pv-highlight-toggle-container {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 16px;
        background: #fff;
        border-bottom: 1px solid #ddd;
        flex-shrink: 0;
    }

    .text-comparison .e-pv-highlight-toggle-container label {
        font-size: 14px;
        color: #101112;
    }

    .text-comparison .e-pv-highlight-toggle-container .e-checkbox {
        display: flex;
    }

    .text-comparison .e-pv-differences-list {
        padding: 8px;
        overflow-y: auto;
        flex: 1;
        min-height: 0;
    }

    .text-comparison .e-pv-difference-card {
        background: #fff;
        border: 1px solid #d8d8d8;
        border-radius: 4px;
        margin-bottom: 10px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, .1);
    }

    #pdf-comparer-panel button:first-child {
        display: none !important;
    }
</style>