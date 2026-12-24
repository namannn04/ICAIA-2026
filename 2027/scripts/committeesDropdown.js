// Function to toggle the dropdown menu
function toggleDropdown(id) {
  const dropdown = document.getElementById(id);
  if (!dropdown) return;
  const allDropdowns = document.querySelectorAll('.dropdown-menu');
  allDropdowns.forEach((item) => {
    if (item.id !== id) {
      item.classList.add('hidden');
    }
  });
  dropdown.classList.toggle('hidden');
}

// Open the default dropdowns if present on the page
const organisingChairDropdown = document.getElementById('patrons_dropdown');
if (organisingChairDropdown) {
  organisingChairDropdown.classList.remove('hidden');
}

const track12 = document.getElementById('track1');
if (track12) {
  track12.classList.remove('hidden');
}
