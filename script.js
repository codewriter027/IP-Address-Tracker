const searchBtn = document.getElementById('searchbtn');

var ip = document.getElementById('ip');
var locationName = document.getElementById('location');
var time = document.getElementById('time');
var ispName = document.getElementById('isp');

let lat = 51.505;
let lng = -0.09;

// Initialize map once
var map = L.map('map').setView([lat, lng], 13);

var customIcon = L.icon({
  iconUrl: './images/icon-location.svg', // path to your SVG
  iconSize: [30, 40],                  // size of the icon (width, height)
  iconAnchor: [20, 40],                // point of the icon which will correspond to marker's location
  popupAnchor: [0, -40]                // point from which the popup should open relative to the iconAnchor
});

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Create marker once
var marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

searchBtn.addEventListener('click', () => {
  const ipAddress = document.getElementById('address').value;
  ip.innerText = ipAddress;

  fetch('https://geo.ipify.org/api/v2/country,city?apiKey=[YOUR_API_KEY]&ipAddress=' + ipAddress)
    .then(response => response.json())
    .then(data => {
      locationName.innerText = data.location.region + ', ' + data.location.country;
      time.innerText = 'UTC ' + data.location.timezone;
      ispName.innerText = data.isp;

      lat = data.location.lat;
      lng = data.location.lng;

      // Update map view
      map.setView([lat, lng], 13);

      // Move marker
      marker.setLatLng([lat, lng]);

      // Update popup
      marker.openPopup();
    })
    .catch(error => {
      console.error('Error:', error);
    });
});