// Planet data object
const planetData = {
  sun: { 
    name: 'Sun', 
    diameter: '1,391,000 km', 
    distance: 'Center of System', 
    day: '25 Earth days', 
    year: 'N/A' 
  },
  mercury: { 
    name: 'Mercury', 
    diameter: '4,879 km', 
    distance: '58M km from Sun', 
    day: '59 Earth days', 
    year: '88 Earth days' 
  },
  venus: { 
    name: 'Venus', 
    diameter: '12,104 km', 
    distance: '108M km from Sun', 
    day: '243 Earth days', 
    year: '225 Earth days' 
  },
  earth: { 
    name: 'Earth', 
    diameter: '12,742 km', 
    distance: '150M km from Sun', 
    day: '24 hours', 
    year: '365.25 days' 
  },
  mars: { 
    name: 'Mars', 
    diameter: '6,779 km', 
    distance: '228M km from Sun', 
    day: '24.6 hours', 
    year: '687 Earth days' 
  },
  jupiter: { 
    name: 'Jupiter', 
    diameter: '139,820 km', 
    distance: '778M km from Sun', 
    day: '9.9 hours', 
    year: '12 Earth years' 
  },
  saturn: { 
    name: 'Saturn', 
    diameter: '116,460 km', 
    distance: '1.4B km from Sun', 
    day: '10.7 hours', 
    year: '29 Earth years' 
  },
  uranus: { 
    name: 'Uranus', 
    diameter: '50,724 km', 
    distance: '2.9B km from Sun', 
    day: '17.2 hours', 
    year: '84 Earth years' 
  }
};

// Start the VR experience
function startExperience() {
  document.getElementById('instructions').classList.add('hidden');
  document.getElementById('info-panel').classList.add('visible');
}

// Display planet information
function showPlanetInfo(data) {
  document.getElementById('planet-name').textContent = data.name;
  document.getElementById('diameter').textContent = data.diameter;
  document.getElementById('distance').textContent = data.distance;
  document.getElementById('day').textContent = data.day;
  document.getElementById('year').textContent = data.year;
  document.getElementById('info-panel').classList.add('visible');
}

// Focus camera on specific planet
function focusPlanet(planetId) {
  const planet = document.getElementById(planetId);
  const camera = document.getElementById('camera-rig');
  const pos = planet.getAttribute('position');
  
  // Set appropriate camera distance based on planet size
  const distance = planetId === 'sun' ? 15 : 
                   (planetId === 'jupiter' || planetId === 'saturn') ? 12 : 8;
  
  // Animate camera to planet
  camera.setAttribute('animation', {
    property: 'position',
    to: `${pos.x} ${pos.y + 2} ${pos.z + distance}`,
    dur: 2000,
    easing: 'easeInOutQuad'
  });
  
  // Show planet information
  showPlanetInfo(planetData[planetId]);
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  const clickables = document.querySelectorAll('.clickable');
  
  clickables.forEach(planet => {
    // Click event to show info
    planet.addEventListener('click', function() {
      const name = this.getAttribute('data-name');
      const data = {
        name: name,
        diameter: this.getAttribute('data-diameter'),
        distance: this.getAttribute('data-distance'),
        day: this.getAttribute('data-day'),
        year: this.getAttribute('data-year')
      };
      showPlanetInfo(data);
    });
    
    // Hover effect - scale up
    planet.addEventListener('mouseenter', function() {
      this.setAttribute('scale', '1.1 1.1 1.1');
    });
    
    // Hover effect - scale back
    planet.addEventListener('mouseleave', function() {
      this.setAttribute('scale', '1 1 1');
    });
  });
});