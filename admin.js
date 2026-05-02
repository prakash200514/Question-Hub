document.addEventListener('DOMContentLoaded', () => {
    loadPendingUploads();
    updateStats();
});

function loadPendingUploads() {
    const pendingTable = document.getElementById('pending-table-body');
    const pending = JSON.parse(localStorage.getItem('pending_uploads') || '[]');

    pendingTable.innerHTML = '';

    if (pending.length === 0) {
        pendingTable.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 3rem; color: var(--text-secondary);">No pending approvals at the moment.</td></tr>';
        return;
    }

    pending.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.title}</td>
            <td>${item.subject}</td>
            <td>${item.grade}</td>
            <td>${item.category}</td>
            <td><span class="badge badge-pending">Pending</span></td>
            <td class="action-btns">
                <button class="btn btn-approve btn-small" onclick="approveItem(${index})">Approve</button>
                <button class="btn btn-reject btn-small" onclick="rejectItem(${index})">Reject</button>
            </td>
        `;
        pendingTable.appendChild(row);
    });
}

window.approveItem = function(index) {
    const pending = JSON.parse(localStorage.getItem('pending_uploads') || '[]');
    const approved = JSON.parse(localStorage.getItem('approved_uploads') || '[]');

    const item = pending.splice(index, 1)[0];
    item.status = 'approved';
    approved.push(item);

    localStorage.setItem('pending_uploads', JSON.stringify(pending));
    localStorage.setItem('approved_uploads', JSON.stringify(approved));

    loadPendingUploads();
    updateStats();
    alert('Resource approved successfully!');
};

window.rejectItem = function(index) {
    if (confirm('Are you sure you want to reject this upload?')) {
        const pending = JSON.parse(localStorage.getItem('pending_uploads') || '[]');
        pending.splice(index, 1);
        localStorage.setItem('pending_uploads', JSON.stringify(pending));
        loadPendingUploads();
        updateStats();
    }
};

function updateStats() {
    const pending = JSON.parse(localStorage.getItem('pending_uploads') || '[]');
    const approved = JSON.parse(localStorage.getItem('approved_uploads') || '[]');

    document.getElementById('total-resources').innerText = pending.length + approved.length;
    document.getElementById('pending-count').innerText = pending.length;
    document.getElementById('approved-today').innerText = approved.length;
}

window.clearAllData = function() {
    if (confirm('This will clear all localStorage data. Proceed?')) {
        localStorage.clear();
        location.reload();
    }
};
