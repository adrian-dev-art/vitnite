import { useState } from 'react';
import { X, Save } from 'lucide-react';

const DocumentEditor = ({ document, onSave, onClose }) => {
    const [jsonData, setJsonData] = useState(
        document ? JSON.stringify(document, null, 2) : '{}'
    );
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        try {
            const parsed = JSON.parse(jsonData);
            setSaving(true);
            setError(null);
            await onSave(parsed);
        } catch (err) {
            if (err instanceof SyntaxError) {
                setError('Invalid JSON syntax: ' + err.message);
            } else {
                setError(err.message || 'Failed to save document');
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content document-editor glass-card" onClick={e => e.stopPropagation()}>
                <div className="editor-header">
                    <h3>{document ? 'Edit Document' : 'Create Document'}</h3>
                    <button onClick={onClose} className="btn-icon">
                        <X size={20} />
                    </button>
                </div>

                {error && (
                    <div className="error-message">
                        <p>{error}</p>
                    </div>
                )}

                <div className="editor-body">
                    <textarea
                        value={jsonData}
                        onChange={(e) => setJsonData(e.target.value)}
                        className="json-editor"
                        spellCheck={false}
                        placeholder="Enter JSON document..."
                    />
                </div>

                <div className="editor-footer">
                    <button onClick={onClose} className="btn-cancel">
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="btn-save"
                        disabled={saving}
                    >
                        <Save size={16} />
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DocumentEditor;
