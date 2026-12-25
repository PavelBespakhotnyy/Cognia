import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { deleteMaterial } from '../store/librarySlice';
import type { Material } from '../store/librarySlice';
import { UploadMaterialModal } from '../components/modals/UploadMaterialModal';
import { BaseModal } from '../components/modals/BaseModal';
import './LibraryPage.css';

export function LibraryPage() {
  const dispatch = useDispatch<AppDispatch>();
  const materials = useSelector((state: RootState) => state.library.materials);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'PDF' | 'DOC' | 'PPT'>('all');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  const filtered = materials.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || m.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="library-page">
      <header className="library-header">
        <h1>Library</h1>
        <div className="library-header-actions">
          <input
            type="text"
            placeholder="Search materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
          <div className="library-type-filter">
            {(['all', 'PDF', 'DOC', 'PPT'] as const).map((t) => (
              <button
                key={t}
                className={typeFilter === t ? 'active' : ''}
                onClick={() => setTypeFilter(t)}
              >
                {t === 'all' ? 'All' : t}
              </button>
            ))}
          </div>
          <button className="cta-button" onClick={() => setIsUploadOpen(true)}>
            + Upload Material
          </button>
        </div>
      </header>

      <div className="library-grid">
        {filtered.map((m) => (
          <div
            key={m.id}
            className="material-card"
            onClick={() => setSelectedMaterial(m)}
          >
            <div className="material-card-icon">{m.type}</div>
            <div className="material-card-info">
              <h3>{m.name}</h3>
              <p className="material-card-meta">Uploaded {m.uploadedAt}</p>
              <p className="material-card-usage">
                {m.usages.length === 0
                  ? 'Not used yet'
                  : `Used ${m.usages.length} time${m.usages.length > 1 ? 's' : ''}`}
              </p>
            </div>
            <button
              className="material-card-delete"
              title="Delete"
              onClick={(e) => {
                e.stopPropagation();
                dispatch(deleteMaterial(m.id));
              }}
            >
              🗑
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="library-empty">No materials match your search.</p>
        )}
      </div>

      {/* loading modal */}
      <UploadMaterialModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />

      {/* Usage History Modal */}
      <BaseModal
        isOpen={!!selectedMaterial}
        onClose={() => setSelectedMaterial(null)}
        title={selectedMaterial ? `Usage: ${selectedMaterial.name}` : ''}
      >
        {selectedMaterial && (
          <div className="usage-history">
            {selectedMaterial.usages.length === 0 ? (
              <p className="usage-empty">
                This material hasn't been used in any lesson yet.
              </p>
            ) : (
              <ul className="usage-list">
                {selectedMaterial.usages.map((u, idx) => (
                  <li key={idx} className="usage-item">
                    <div>
                      <strong>{u.date}</strong> — {u.studentName}
                    </div>
                    <div className="usage-topic">Topic: {u.topic}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </BaseModal>
    </div>
  );
}