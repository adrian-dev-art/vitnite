import { useState, useEffect } from 'react';
import {
    getDatabaseStats,
    getCollectionDocuments,
    createDocument,
    updateDocument,
    deleteDocument
} from '../../utils/adminApi.js';
import { Database, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Search, Eye } from 'lucide-react';
import DocumentEditor from './DocumentEditor';
import DatabaseMindMap from './DatabaseMindMap';

const DatabaseExplorer = () => {
    const [collections, setCollections] = useState([]);
    const [selectedCollection, setSelectedCollection] = useState(null);
    const [documents, setDocuments] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalDocuments, setTotalDocuments] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showEditor, setShowEditor] = useState(false);
    const [editingDoc, setEditingDoc] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [viewingDoc, setViewingDoc] = useState(null);

    useEffect(() => {
        fetchCollections();
    }, []);

    useEffect(() => {
        if (selectedCollection) {
            fetchDocuments();
        }
    }, [selectedCollection, currentPage]);

    const fetchCollections = async () => {
        try {
            const data = await getDatabaseStats();
            setCollections(data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch collections');
        } finally {
            setLoading(false);
        }
    };

    const fetchDocuments = async () => {
        if (!selectedCollection) return;

        setLoading(true);
        try {
            const data = await getCollectionDocuments(selectedCollection, currentPage, 10);
            setDocuments(data.documents);
            setTotalPages(data.totalPages);
            setTotalDocuments(data.totalDocuments);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch documents');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateDocument = () => {
        setEditingDoc(null);
        setShowEditor(true);
    };

    const handleEditDocument = (doc) => {
        setEditingDoc(doc);
        setShowEditor(true);
    };

    const handleSaveDocument = async (data) => {
        try {
            if (editingDoc) {
                await updateDocument(selectedCollection, editingDoc._id, data);
            } else {
                await createDocument(selectedCollection, data);
            }
            setShowEditor(false);
            setEditingDoc(null);
            fetchDocuments();
        } catch (err) {
            throw new Error(err.response?.data?.message || 'Failed to save document');
        }
    };

    const handleDeleteDocument = async (id) => {
        try {
            await deleteDocument(selectedCollection, id);
            setDeleteConfirm(null);
            fetchDocuments();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete document');
        }
    };

    const renderDocumentPreview = (doc) => {
        const preview = { ...doc };
        delete preview.__v;

        return (
            <div className="document-preview">
                {Object.entries(preview).slice(0, 5).map(([key, value]) => (
                    <div key={key} className="preview-field">
                        <span className="field-key">{key}:</span>
                        <span className="field-value">
                            {typeof value === 'object' && value !== null
                                ? value.name || value.email || JSON.stringify(value).substring(0, 50) + '...'
                                : String(value).substring(0, 50)}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    if (loading && !selectedCollection) {
        return (
            <div className="database-explorer-loading">
                <div className="loading-spinner"></div>
                <p>Loading database...</p>
            </div>
        );
    }

    return (
        <div className="database-explorer">
            <div className="explorer-header">
                <h2>
                    <Database size={24} />
                    Database Explorer
                </h2>
            </div>

            <div className="explorer-content">
                <div className="collections-sidebar glass-card">
                    <h3>Collections</h3>
                    <div className="collections-list">
                        {collections.map((col) => (
                            <button
                                key={col.name}
                                className={`collection-item ${selectedCollection === col.name ? 'active' : ''}`}
                                onClick={() => {
                                    setSelectedCollection(col.name);
                                    setCurrentPage(1);
                                }}
                            >
                                <span className="collection-name">{col.name}</span>
                                <span className="collection-count">{col.count}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="documents-panel">
                    {selectedCollection ? (
                        <>
                            <div className="documents-header glass-card">
                                <div className="header-info">
                                    <h3>{selectedCollection}</h3>
                                    <span className="doc-count">{totalDocuments} documents</span>
                                </div>
                                <button onClick={handleCreateDocument} className="btn-create">
                                    <Plus size={16} />
                                    Create New
                                </button>
                            </div>

                            {error && (
                                <div className="error-message glass-card">
                                    <p>{error}</p>
                                </div>
                            )}

                            <div className="documents-grid">
                                {loading ? (
                                    <div className="loading-spinner"></div>
                                ) : documents.length > 0 ? (
                                    documents.map((doc) => (
                                        <div key={doc._id} className="document-card glass-card">
                                            <div className="document-header">
                                                <span className="document-id">ID: {doc._id.substring(0, 8)}...</span>
                                                <div className="document-actions">
                                                    <button
                                                        onClick={() => setViewingDoc(doc)}
                                                        className="btn-icon btn-view"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleEditDocument(doc)}
                                                        className="btn-icon"
                                                        title="Edit"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteConfirm(doc._id)}
                                                        className="btn-icon btn-danger"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                            {renderDocumentPreview(doc)}
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-data">No documents found</div>
                                )}
                            </div>

                            {totalPages > 1 && (
                                <div className="pagination glass-card">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="btn-page"
                                    >
                                        <ChevronLeft size={16} />
                                        Previous
                                    </button>
                                    <span className="page-info">
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="btn-page"
                                    >
                                        Next
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="empty-state glass-card">
                            <Database size={48} />
                            <p>Select a collection to view documents</p>
                        </div>
                    )}
                </div>
            </div>

            {showEditor && (
                <DocumentEditor
                    document={editingDoc}
                    onSave={handleSaveDocument}
                    onClose={() => {
                        setShowEditor(false);
                        setEditingDoc(null);
                    }}
                />
            )}

            {deleteConfirm && (
                <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
                    <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                        <h3>Confirm Deletion</h3>
                        <p>Are you sure you want to delete this document? This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button onClick={() => setDeleteConfirm(null)} className="btn-cancel">
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDeleteDocument(deleteConfirm)}
                                className="btn-delete"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {viewingDoc && (
                <DatabaseMindMap
                    document={viewingDoc}
                    collection={selectedCollection}
                    onClose={() => setViewingDoc(null)}
                />
            )}
        </div>
    );
};

export default DatabaseExplorer;
