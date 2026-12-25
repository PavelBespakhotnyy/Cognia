import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { BaseModal } from './BaseModal';
import { addMaterial } from '../../store/librarySlice';
import type { MaterialType } from '../../mocks/materials.mock';
import type { AppDispatch } from '../../store';

interface UploadMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UploadMaterialModal({ isOpen, onClose }: UploadMaterialModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState('');
  const [type, setType] = useState<MaterialType>('PDF');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    dispatch(
      addMaterial({
        id: String(Date.now()),
        name,
        type,
        uploadedAt: new Date().toISOString().slice(0, 10),
        usages: [],
      })
    );

    setName('');
    setType('PDF');
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Upload Material">
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label>Material Name</label>
          <input
            type="text"
            required
            placeholder="Fractions Review Worksheet"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as MaterialType)}
            className="form-select"
          >
            <option value="PDF">PDF</option>
            <option value="DOC">DOC</option>
            <option value="PPT">PPT</option>
          </select>
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="cta-button">
            Upload
          </button>
        </div>
      </form>
    </BaseModal>
  );
}