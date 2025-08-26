function showDetails(title, details) {
  document.getElementById('cropTitle').innerText = title;
  document.getElementById('cropDetails').innerText = details;
  document.getElementById('cropModal').style.display = 'flex';
}
function closeModal() {
  document.getElementById('cropModal').style.display = 'none';
}
window.onclick = function(event) {
  if (event.target == document.getElementById('cropModal')) {
    closeModal();
  }
}
