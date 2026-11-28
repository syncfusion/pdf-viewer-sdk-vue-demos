<template>
    <div>
        <div class="control-section">
            <!-- Share Information Bar -->
            <div
                class="e-share-info-bar"
                :style="{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    backgroundColor: '#f3f3f3',
                    marginBottom: '20px',
                    borderBottom: '1px solid #e0e0e0',
                    gap: '16px',
                    flexWrap: 'wrap'
                }"
            >
                <!-- Left side: Information text -->
                <div :style="{ flex: 1, minWidth: '300px', color: '#333', fontSize: '14px' }">
                    Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same document.
                </div>

                <!-- Right side: Action buttons -->
                <div id="ShareOptions" :style="{ display: 'flex', gap: '12px', alignItems: 'center' }">
                    <div>
                        <button
                            @click="handleShareWithFriend"
                            type="button"
                            class="e-share-friend-btn"
                            :style="{
                                padding: '8px 16px',
                                backgroundColor: '#0078d4',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: 500,
                                whiteSpace: 'nowrap',
                                transition: 'background-color 0.2s'
                            }"
                            @mouseenter="onShareFriendEnter"
                            @mouseleave="onShareFriendLeave"
                            title="Share with a Friend"
                            aria-label="Share with a Friend"
                        >
                            Share with a Friend
                        </button>
                    </div>

                    <div>
                        <button
                            @click="handleCopyUrl"
                            type="button"
                            class="e-copy-url-btn"
                            :disabled="copyButtonText === 'Copied!'"
                            :style="{
                                padding: '8px 16px',
                                backgroundColor: copyButtonText === 'Copied!' ? '#107c10' : '#0078d4',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: copyButtonText === 'Copied!' ? 'default' : 'pointer',
                                fontSize: '13px',
                                fontWeight: 500,
                                whiteSpace: 'nowrap',
                                transition: 'background-color 0.2s'
                            }"
                            @mouseenter="onCopyUrlEnter"
                            @mouseleave="onCopyUrlLeave"
                            :title="copyButtonText"
                            :aria-label="copyButtonText"
                        >
                            {{ copyButtonText }}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Render the PDF Viewer with collaborative editing enabled -->
            <ejs-pdfviewer
                id="container"
                ref="pdfviewer"
                :documentPath="documentPath"
                resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                :style="{ height: 'calc(100vh - 300px)' }"
                :enableCollaborativeEditing="true"
                :pageOrganizerSettings="pageOrganizerSettings"
                :created="viewerCreated"
                :resourcesLoaded="resourcesLoaded"
                :documentLoad="documentLoad"
                :documentChanged="documentChanged"
            ></ejs-pdfviewer>
        </div>
        <div id="action-description">
            <p>
                This sample demonstrates how multiple users can collaboratively edit a PDF document in real time.
                Open this URL in multiple browser windows (or share the same room id) to see the live editing of
                annotations and form fields across all connected users.
            </p>
        </div>
        <div id="description">
            <p>
                This sample demonstrates the real-time collaborative editing capability of the Syncfusion Vue PDF Viewer,
                which integrates with the <code>@syncfusion/ej2-collaborator</code> package to enable multi-user editing
                over a WebSocket-based collaboration service. The <code>PdfViewerAdapter</code> provided with this sample
                acts as a bridge between the viewer, the collaboration client, and the backend collaboration service.
            </p>
            <p><strong>Key Features</strong></p>
            <ul>
                <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents with a customized toolbar including open, undo/redo, page navigation, magnification, pan, selection, comment, search, print, and download options.</li>
                <li><strong>Annotation collaboration</strong> - Multiple users can add, modify, and delete annotations simultaneously, with all changes automatically synchronized across connected participants.</li>
                <li><strong>Form field value collaboration</strong> - Users can collaboratively update form field values, with any value changes instantly reflected for every connected user.</li>
                <li><strong>Form designer collaboration</strong> - Users can collaboratively add, modify properties, delete, and update form fields through the built-in Form Designer, fully synchronized in real time.</li>
                <li><strong>Page organization collaboration</strong> - Users can add, delete, copy, import, and rearrange pages, with structural changes automatically synchronized across all connected users.</li>
                <li><strong>Shareable session URL</strong> - Provides a "Share with a Friend" button using the Web Share API with a clipboard copy fallback, linking all users to the same collaboration room.</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/getting-started"> Getting Started with Vue PDF Viewer</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/toolbar-customization/primary-toolbar"> Toolbar Customization in Vue PDF Viewer</a></li>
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
#container {
    height: 640px;
}
</style>
<script lang="ts">
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer } from "@syncfusion/ej2-vue-pdfviewer";
import { PdfViewer, CollaborativeEditingHandler } from "@syncfusion/ej2-pdfviewer";
import { CollaborationClient } from "@syncfusion/ej2-collaborator";
import { ICollaborationProvider, ICollaborationActionData } from "@syncfusion/ej2-collaborator";

/**
 * Reactive collaboration surface for the sample (service URL, user roster, and avatars).
 * Mirrors the React reference sample so that the same backend can be used for demos.
 */
const collaborativeEditingData: any = {
    documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
    serviceUrl: 'https://newapp-278444-d4gpg4hsgeg3gzas.centralindia-01.azurewebsites.net/',
    userList: ['Bryan', 'Louis', 'Grace', 'Alvin'],
    userImages: {
        Bryan: 'https://ej2.syncfusion.com/demos/src/avatar/images/pic01.png',
        Grace: 'https://ej2.syncfusion.com/demos/src/avatar/images/pic03.png',
        Louis: 'https://ej2.syncfusion.com/demos/src/avatar/images/pic02.png',
        Alvin: 'https://ej2.syncfusion.com/demos/src/avatar/images/pic04.png'
    }
};

/**
 * PdfViewerAdapter - Client-Side Collaboration Provider
 *
 * Mirrors the React reference sample:
 *  - Initialises the source-level CollaborativeEditingHandler for routing/version tracking.
 *  - Performs the product-specific REST call to /api/CollaborativeEditing/ImportFile and
 *    captures the response payload as `pendingOperations` snapshots to replay on documentLoad.
 *  - Fulfils the ICollaborationProvider contract by stamping user avatars onto remote actions
 *    so that the toolbar avatar list updates for addUser and connectionId events.
 *  - Persists the active room id in localStorage so that the first paint always has a room
 *    and URL sharing flows join the same session.
 */
class PdfViewerAdapter implements ICollaborationProvider {
    private static readonly activeRoomIdsStorageKey: string = 'PdfViewerAdapter.activeRoomIds';
    private static readonly activeSessionRoomIdStorageKey: string = 'PdfViewerAdapter.activeSessionRoomId';

    private collaborativeEditingHandler: CollaborativeEditingHandler;
    private fileName: string = '';
    public currentRoomName: string = '';
    private isDocumentLoaded: boolean = false;
    private pendingOperations: any = null;
    private userImages?: { [key: string]: string };
    private currentUser: string;
    private serviceUrl: string;

    constructor(
        private viewer: PdfViewer,
        serviceUrl: string,
        currentUser: string,
        userImages?: { [key: string]: string }
    ) {
        this.currentUser = currentUser;
        this.userImages = userImages;
        this.serviceUrl = serviceUrl;

        this.collaborativeEditingHandler = new CollaborativeEditingHandler(viewer, currentUser);
    }

    public async loadFromServer(fileName?: string): Promise<string> {
        this.isDocumentLoaded = false;
        this.fileName = fileName || 'document.pdf';

        const roomName: string = this.getRoomName();
        this.currentRoomName = roomName;

        try {
            const response: Response = await fetch(
                `${this.serviceUrl}api/CollaborativeEditing/ImportFile`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        roomName: roomName,
                        fileName: this.fileName,
                        currentUser: this.currentUser
                    })
                }
            );

            if (!response.ok) {
                throw new Error(`Failed to join collaboration room: ${response.statusText}`);
            }

            const responseText: string = await response.text();
            await this.open(responseText, roomName);

            return roomName;
        } catch (error) {
            console.error('[PdfViewerAdapter] Error loading from server:', error);
            throw error;
        }
    }

    public async open(responseText: string, roomName: string): Promise<void> {
        try {
            const data: any = JSON.parse(responseText);
            const version: number = data.version || data.currentVersion || 0;

            this.collaborativeEditingHandler.updateRoomInfo(
                roomName,
                version,
                `${this.serviceUrl}api/CollaborativeEditing/`
            );
            this.pendingOperations = data.operations;
            this.isDocumentLoaded = true;
        } catch (error) {
            console.error('[PdfViewerAdapter] Error initializing document:', error);
            throw error;
        }
    }

    public async sendActionToServer(operations: any[]): Promise<void> {
        if (!operations || operations.length === 0) {
            return;
        }
        await this.collaborativeEditingHandler.sendActionToServer(operations);
    }

    public applyRemoteAction(action: string, data: ICollaborationActionData): void {
        if (action === 'addUser') {
            const payload: any = (data as any).payload;
            if (Array.isArray(payload) && payload.length > 0) {
                payload.forEach((user: any) => {
                    user.image = this.userImages ? this.userImages[user.currentUser] : undefined;
                });
            } else if (payload) {
                payload.image = this.userImages ? this.userImages[payload.currentUser] : undefined;
            }
        } else if (action === 'connectionId') {
            const image: string = this.userImages ? this.userImages[this.currentUser] : '';
            (data as any).payload = { payload: (data as any).payload, image: image };
        }
        this.collaborativeEditingHandler.applyRemoteAction(action, (data as any).payload);
    }

    /**
     * Reads or generates the room id for the active collaboration session.
     *
     * Resolution order:
     *   1. URL hash query (`#...hash?...&id=<roomId>`) - mirrors the React reference
     *      and the most recently navigated URL.
     *   2. Top-level query string (`?id=<roomId>`) for deployments without hash routing.
     *   3. sessionStorage (per-tab, copied on tab duplication). This is what makes
     *      a page refresh AND a freshly duplicated tab reconnect to the same room
     *      even when the URL no longer carries `?id=` (e.g. when the URL was
     *      copy/pasted from a browser that stripped the hash query, or when the
     *      sample was re-opened via deep-link without the query).
     *   4. Generate a fresh id, persist to URL + sessionStorage + localStorage and
     *      return it.
     */
    private getRoomName(): string {
        const hash: string = window.location.hash;
        const hashQueryIndex: number = hash.indexOf('?');
        const hashParams: URLSearchParams = new URLSearchParams(
            hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : ''
        );
        let roomId: string | null = hashParams.get('id');

        // Fallback to the top-level query string for deployments without hash routing.
        if (!roomId) {
            roomId = new URLSearchParams(window.location.search).get('id');
        }

        // sessionStorage fallback - survives within a tab (refresh) and is copied at
        // the moment of tab duplication, so duplicate tabs share the active room.
        if (!roomId) {
            roomId = this.getActiveSessionRoomId();
        }

        if (!roomId) {
            roomId = Math.random().toString(32).slice(2);
            // Rewrite only the query inside the current hash route instead of replacing the
            // whole URL, so the hash route is preserved. replaceState does not fire a hashchange,
            // so vue-router's createWebHashHistory is not re-triggered and the sample stays
            // mounted while the room id is preserved in the address bar.
            // Other existing hash params (if any) are preserved.
            hashParams.set('id', roomId);
            const route: string = hashQueryIndex > -1 ? hash.substring(0, hashQueryIndex) : hash;
            window.history.replaceState({}, '', route + '?' + hashParams.toString());
        }

        // Persist for refresh / duplicate-tab.
        this.rememberActiveSessionRoomId(roomId);
        this.rememberRoomId(roomId);

        return roomId;
    }

    /**
     * Reads the current tab's room id from sessionStorage. sessionStorage is
     * scoped per-tab and is automatically copied to a duplicated tab at the
     * moment of duplication, which is exactly what we need to keep duplicate
     * tabs in the same room.
     */
    private getActiveSessionRoomId(): string | null {
        try {
            const value: string | null = window.sessionStorage.getItem(
                PdfViewerAdapter.activeSessionRoomIdStorageKey
            );
            return value && value.length > 0 ? value : null;
        } catch {
            return null;
        }
    }

    private rememberActiveSessionRoomId(roomId: string): void {
        try {
            window.sessionStorage.setItem(
                PdfViewerAdapter.activeSessionRoomIdStorageKey,
                roomId
            );
        } catch {
            // sessionStorage may be unavailable in private mode - ignore.
        }
    }

    private getActiveRoomIds(): string[] {
        try {
            const rawValue: string | null = window.localStorage.getItem(PdfViewerAdapter.activeRoomIdsStorageKey);
            const roomIds: unknown = rawValue ? JSON.parse(rawValue) : [];
            return Array.isArray(roomIds)
                ? roomIds.filter((roomId: unknown): roomId is string => typeof roomId === 'string' && !!roomId)
                : [];
        } catch {
            return [];
        }
    }

    private rememberRoomId(roomId: string): void {
        try {
            const roomIds: string[] = this.getActiveRoomIds();
            if (roomIds.indexOf(roomId) === -1) {
                roomIds.push(roomId);
                window.localStorage.setItem(
                    PdfViewerAdapter.activeRoomIdsStorageKey,
                    JSON.stringify(roomIds)
                );
            }
        } catch {
            // localStorage may be unavailable in private mode - ignore.
        }
    }

    public updatePendingOperations(): any {
        if (this.pendingOperations && this.pendingOperations.length > 0) {
            for (const op of this.pendingOperations) {
                this.collaborativeEditingHandler.applyRemoteAction(op.type, op);
            }
        }
    }
}

export default {
    components: {
        'ejs-pdfviewer': PdfViewerComponent
    },
    data: function () {
        return {
            documentPath: collaborativeEditingData.documentPath,
            resourceUrl: 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib',
            copyButtonText: 'Copy URL',
            currentUserName: collaborativeEditingData.userList[
                Math.floor(Math.random() * collaborativeEditingData.userList.length)
            ],
            adapter: null as any,
            client: null as any,
            isDocumentLoaded: false,
            adapterCurrentRoomName: '',
            adapterServiceUrl: '',
            pageOrganizerSettings: { showImageZoomingSlider: true }
        };
    },
    provide: {
        PdfViewer: [Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]
    },
    methods: {
        handleShareWithFriend: async function () {
            const currentUrl = window.location.href;
            try {
                if (navigator.share) {
                    await navigator.share({
                        title: document.title || 'Collaborative PDF Editing',
                        url: currentUrl
                    });
                } else {
                    await navigator.clipboard.writeText(currentUrl);
                }
            } catch (error) {
                console.error('Share or copy failed:', error);
            }
        },
        onShareFriendEnter: function (event: MouseEvent) {
            (event.currentTarget as HTMLElement).style.backgroundColor = '#005a9e';
        },
        onShareFriendLeave: function (event: MouseEvent) {
            (event.currentTarget as HTMLElement).style.backgroundColor = '#0078d4';
        },
        handleCopyUrl: async function () {
            try {
                await navigator.clipboard.writeText(window.location.href);
                (this as any).copyButtonText = 'Copied!';
                setTimeout(() => {
                    (this as any).copyButtonText = 'Copy URL';
                }, 3000);
            } catch (error) {
                console.error('Copy failed:', error);
            }
        },
        onCopyUrlEnter: function (event: MouseEvent) {
            if ((this as any).copyButtonText !== 'Copied!') {
                (event.currentTarget as HTMLElement).style.backgroundColor = '#005a9e';
            }
        },
        onCopyUrlLeave: function (event: MouseEvent) {
            if ((this as any).copyButtonText !== 'Copied!') {
                (event.currentTarget as HTMLElement).style.backgroundColor = '#0078d4';
            }
        },
        viewerCreated: function () {
            const viewer: any = (document.getElementById('container') as any).ej2_instances[0];
            if (viewer) {
                viewer.toolbarSettings = {
                    showTooltip: true,
                    toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool',
                        'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool',
                        'RedactionEditTool', 'FormDesignerEditTool', 'SearchOption', 'PrintOption', 'DownloadOption']
                };
                viewer.dataBind();
            }
        },
        documentLoad: function () {
            var self: any = this;
            if (self.adapter && typeof self.adapter.updatePendingOperations === 'function') {
                self.adapter.updatePendingOperations();
            }
        },
        resourcesLoaded: function () {
            var self: any = this;
            if (self.isDocumentLoaded) {
                return;
            }
            const pdfViewer: any = (self.$refs.pdfviewer && (self.$refs.pdfviewer as any).ej2Instances) || (document.getElementById('container') as any).ej2_instances[0];
            const serviceUrl: string = (collaborativeEditingData as any).serviceUrl;
            const userImages: { [key: string]: string } = (collaborativeEditingData as any).userImages;

            self.adapterServiceUrl = serviceUrl;

            self.adapter = new PdfViewerAdapter(pdfViewer, serviceUrl, self.currentUserName, userImages);
            if (CollaborationClient) {
                self.client = new CollaborationClient(self.adapter, {
                    serviceUrl: serviceUrl,
                    connectionType: 'websocket',
                    currentUser: self.currentUserName,
                    onUserJoined: (user: any) => {
                        console.log('User Joined', user);
                    },
                    onUserLeft: (user: any) => {
                        console.log('User Left', user);
                    }
                });
            }
            self.isDocumentLoaded = true;

            (async () => {
                try {
                    const roomName: string = await self.adapter.loadFromServer();
                    self.adapterCurrentRoomName = roomName;

                    if (self.client && typeof self.client.joinRoomAsync === 'function') {
                        try {
                            await self.client.joinRoomAsync(roomName);
                        } catch (joinError) {
                            console.warn('[CollaborativeEditing] joinRoomAsync failed; continuing in single-user mode.', joinError);
                        }
                    }

                    try {
                        await self.fetchAndLoadPDFDocument();
                    } catch (fetchError) {
                        console.warn('[CollaborativeEditing] Could not fetch collaborative document; using default documentPath.', fetchError);
                    }
                } catch (error) {
                    console.error('[CollaborativeEditing] Error during collaboration initialization:', error);
                }
            })();
        },
        documentChanged: function (args: any) {
            var self: any = this;
            if (!self.adapter) {
                return;
            }
            try {
                let operations: any;
                if ('annotationId' in args) {
                    if (args.action) {
                        operations = [{
                            action: args.action,
                            annotation: args.annotationId,
                            type: 'annotation',
                            isRedacted: args.isRedacted
                        }];
                    } else {
                        operations = [{
                            type: 'removeUser',
                            client: self.client
                        }];
                    }
                    self.adapter.sendActionToServer(operations);
                } else if ('formField' in args) {
                    operations = [{
                        action: args.action,
                        formField: args.formField,
                        type: 'formField'
                    }];
                    self.adapter.sendActionToServer(operations);
                } else if ('fieldName' in args) {
                    operations = [{
                        action: 'formFieldUpdate',
                        data: args,
                        type: 'formField'
                    }];
                    self.adapter.sendActionToServer(operations);
                } else if ('organizePageActions' in args) {
                    const eventData: any = args;
                    const actionDetails: any = args.organizePageActions && typeof args.organizePageActions === 'string'
                        ? JSON.parse(args.organizePageActions) : '';
                    if (eventData && eventData.savedDocument === null && actionDetails.action && actionDetails.action === 'applyCancelled') {
                        operations = [{
                            type: 'removeUser',
                            client: self.client,
                            currentUser: self.currentUserName
                        }];
                    } else if (eventData && eventData.savedDocument !== null && actionDetails.length > 0 && actionDetails[0].action !== 'applyCancelled') {
                        operations = [{
                            action: 'pageOrganizerUpdate',
                            data: args.organizePageActions,
                            type: 'pageOrganizer'
                        }];
                    } else {
                        return;
                    }
                    self.adapter.sendActionToServer(operations);
                }
            } catch (error) {
                console.error('[CollaborativeEditing] Error processing document changes:', error);
            }
        },

        fetchAndLoadPDFDocument: async function () {
            var self: any = this;
            try {
                // Build query parameters for GetPDFDocument endpoint
                const queryParams = new URLSearchParams({
                    roomName: self.adapterCurrentRoomName || 'default'
                });

                // Fetch PDF document from collaboration service
                const response = await fetch(
                    `${self.adapterServiceUrl}api/CollaborativeEditing/GetPDFDocument?${queryParams.toString()}`,
                    {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json'
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error(`Server error: ${result.error}`);
                }

                // Step 1: Decode Base64 content to binary string
                const binaryString = atob(result.content);

                // Step 2: Convert binary string to Uint8Array
                const bytes = new Uint8Array(binaryString.length);
                for (let i = 0; i < binaryString.length; i++) {
                    bytes[i] = binaryString.charCodeAt(i);
                }

                // Step 3: Create Blob from Uint8Array
                const pdfBlob = new Blob([bytes], { type: 'application/pdf' });

                // Step 4: Load the PDF into the viewer
                await self.loadPDFBlobIntoViewer(pdfBlob, result.fileName);
            } catch (error) {
                console.error('[CollaborativeEditing] Error fetching PDF document:', error);
                throw error;
            }
        },

        loadPDFBlobIntoViewer: function (pdfBlob: Blob, fileName: string) {
            var self: any = this;
            return new Promise<void>((resolve, reject) => {
                const pdfViewer: any = (self.$refs.pdfviewer && (self.$refs.pdfviewer as any).ej2Instances) || (document.getElementById('container') as any).ej2_instances[0];
                const reader = new FileReader();

                reader.onload = () => {
                    try {
                        const arrayBuffer = reader.result as ArrayBuffer;
                        const uint8Array = new Uint8Array(arrayBuffer);

                        // Attempt to load using viewer.load() with Uint8Array
                        if (pdfViewer.load && typeof pdfViewer.load === 'function') {
                            pdfViewer.load(uint8Array, '');
                            pdfViewer.fileName = fileName;
                            pdfViewer.downloadFileName = fileName;
                            resolve();
                            return;
                        }

                        // Fallback: Try loading via data URL
                        const dataReader = new FileReader();
                        dataReader.onload = () => {
                            try {
                                const dataUrl = dataReader.result as string;

                                if (pdfViewer.load && typeof pdfViewer.load === 'function') {
                                    pdfViewer.load(dataUrl, '');
                                    pdfViewer.fileName = fileName;
                                    pdfViewer.downloadFileName = fileName;
                                    resolve();
                                } else {
                                    reject(new Error('Viewer load method not available'));
                                }
                            } catch (error) {
                                reject(error);
                            }
                        };

                        dataReader.onerror = () => {
                            reject(new Error('Failed to read blob as data URL'));
                        };

                        dataReader.readAsDataURL(pdfBlob);
                    } catch (error) {
                        reject(error);
                    }
                };

                reader.onerror = () => {
                    reject(new Error('Failed to read blob as array buffer'));
                };

                reader.readAsArrayBuffer(pdfBlob);
            });
        }
    }
};
</script>