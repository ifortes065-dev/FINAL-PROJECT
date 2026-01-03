import { useState } from 'react';
import Modal from '../components/Modal';

const AddTask = ({ onNavigate }) => {
  const [showModal, setShowModal] = useState(true);

  const handleClose = () => {
    setShowModal(false);
    onNavigate('home');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-[hsl(var(--color-text))] mb-2">Add New Task</h1>
        <p className="text-[hsl(var(--color-text-muted))]">Create a new task to stay organized</p>
      </div>

      <Modal
        isOpen={showModal}
        onClose={handleClose}
        isEditing={false}
      />
    </div>
  );
};

export default AddTask;

