const Modal = ({ isOpen, onClose, children }) => {
  // if modal is not open return nothing
  if (!isOpen) return null;

  return (
    // modal background with dark overlay
    <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={onClose}>
      {/* modal dialog centered */}
      <div className="modal-dialog modal-dialog-centered" onClick={e => e.stopPropagation()}>
        {/* modal content with rounded corners */}
        <div className="modal-content border-0 shadow-lg rounded-4">
          {/* modal body where children will show */}
          <div className="modal-body p-5">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
