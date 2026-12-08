// Gallery image switching (original site functionality)
const images = ['gallery.png', '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'];
const targetImage = document.querySelector('.gallery img');
let imageIndex = 1;

if (targetImage) {
  targetImage.addEventListener('click', () => {
    if (imageIndex === images.length - 1) {
      imageIndex = 0;
    }
    targetImage.src = 'images/' + images[imageIndex];
    imageIndex++;
  });
}

// Load profile information from profile.json
async function loadProfile() {
  try {
    const response = await fetch('profile.json');
    if (!response.ok) {
      throw new Error(`Unable to load profile.json (${response.status})`);
    }

    const profile = await response.json();

    document.getElementById('profile-name').textContent =
      `${profile.firstName} ${profile.lastName}`;
    document.getElementById('profile-age').textContent = profile.age;
    document.getElementById('profile-location').textContent = profile.location;
    document.getElementById('profile-phone').textContent = profile.phone;

    const email = document.getElementById('profile-email');
    email.textContent = profile.email;
    email.href = `mailto:${profile.email}`;
  } catch (error) {
    console.error('Error loading profile:', error);
    document.getElementById('profile-name').textContent = 'Profile could not be loaded';
  }
}

loadProfile();
