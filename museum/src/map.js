// let map;

// async function initMap() {
//   const positions = [
//     { lat: 48.86091, lng: 2.3364, title: "marker1" },
//     { lat: 48.8602, lng: 2.3333, title: "marker2" },
//     { lat: 48.8607, lng: 2.3397, title: "marker3" },
//     { lat: 48.8619, lng: 2.333, title: "marker4" },
//     { lat: 48.8625, lng: 2.3365, title: "marker5" },
//   ];

//   //@ts-ignore
//   const { Map } = await google.maps.importLibrary("maps");
//   const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

//   map = new Map(document.getElementById("map"), {
//     zoom: 16,
//     center: positions[0], // центр по первой точке
//     mapId: "2102486cc65e0787f447c5f7", // заменишь на свой, если есть
//   });


//   // positions.forEach((pos, index) => {
//   //   const pin = new google.maps.marker.PinElement({
//   //     background: index === 0 ? "#131313" : "#6c6c6c",
//   //     borderColor: index === 0 ? "#131313" : "#6c6c6c",
//   //     glyphColor: "#FFFFFF",
//   //   });

//   //   const marker = new AdvancedMarkerElement({
//   //     map: map,
//   //     position: pos,
//   //     title: pos.title,
//   //     content: pin.element,
//   //   });
//   // });

// //   positions.forEach((pos, index) => {
// //   const color = index === 0 ? "#131313" : "#6c6c6c";

// //   const svgIcon = {
// //     url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
// //       <svg width="40" height="40" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
// //         <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"/>
// //         <circle cx="12" cy="9" r="2.5" fill="#ffffff"/>
// //       </svg>
// //     `)}`,
// //     scaledSize: new google.maps.Size(32, 32),
// //     anchor: new google.maps.Point(16, 32) // нижняя точка (острие)
// //   };

// //   const marker = new google.maps.Marker({
// //     position: pos,
// //     map: map,
// //     title: pos.title,
// //     icon: svgIcon
// //   });
// // });


// positions.forEach((pos, index) => {
//   const color = index === 0 ? "#131313" : "#6c6c6c";

//   const svg = `
//     <svg width="40" height="40" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
//       <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"/>
//       <circle cx="12" cy="9" r="2.5" fill="#ffffff"/>
//     </svg>
//   `;

//   const div = document.createElement("div");
//   div.innerHTML = svg;
//   div.style.width = "32px";
//   div.style.height = "32px";

//   const marker = new AdvancedMarkerElement({
//     map: map,
//     position: pos,
//     title: pos.title,
//     content: div,
//   });
// });

// }

// initMap();

function initMap() {
      const positions = [
        { lat: 48.86091, lng: 2.3364, title: "marker1" },
        { lat: 48.8602, lng: 2.3333, title: "marker2" },
        { lat: 48.8607, lng: 2.3397, title: "marker3" },
        { lat: 48.8619, lng: 2.333, title: "marker4" },
        { lat: 48.8625, lng: 2.3365, title: "marker5" },
      ];

      const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 16,
        center: positions[0],
        styles: [
          {
              "featureType": "all",
              "elementType": "geometry.fill",
              "stylers": [
                  {
                      "weight": "2.00"
                  }
              ]
          },
          {
              "featureType": "all",
              "elementType": "geometry.stroke",
              "stylers": [
                  {
                      "color": "#9c9c9c"
                  }
              ]
          },
          {
              "featureType": "all",
              "elementType": "labels.text",
              "stylers": [
                  {
                      "visibility": "on"
                  }
              ]
          },
          {
              "featureType": "landscape",
              "elementType": "all",
              "stylers": [
                  {
                      "color": "#f2f2f2"
                  }
              ]
          },
          {
              "featureType": "landscape",
              "elementType": "geometry.fill",
              "stylers": [
                  {
                      "color": "#ffffff"
                  }
              ]
          },
          {
              "featureType": "landscape.man_made",
              "elementType": "geometry.fill",
              "stylers": [
                  {
                      "color": "#ffffff"
                  }
              ]
          },
          {
              "featureType": "poi",
              "elementType": "all",
              "stylers": [
                  {
                      "visibility": "off"
                  }
              ]
          },
          {
              "featureType": "road",
              "elementType": "all",
              "stylers": [
                  {
                      "saturation": -100
                  },
                  {
                      "lightness": 45
                  }
              ]
          },
          {
              "featureType": "road",
              "elementType": "geometry.fill",
              "stylers": [
                  {
                      "color": "#eeeeee"
                  }
              ]
          },
          {
              "featureType": "road",
              "elementType": "labels.text.fill",
              "stylers": [
                  {
                      "color": "#7b7b7b"
                  }
              ]
          },
          {
              "featureType": "road",
              "elementType": "labels.text.stroke",
              "stylers": [
                  {
                      "color": "#ffffff"
                  }
              ]
          },
          {
              "featureType": "road.highway",
              "elementType": "all",
              "stylers": [
                  {
                      "visibility": "simplified"
                  }
              ]
          },
          {
              "featureType": "road.arterial",
              "elementType": "labels.icon",
              "stylers": [
                  {
                      "visibility": "off"
                  }
              ]
          },
          {
              "featureType": "transit",
              "elementType": "all",
              "stylers": [
                  {
                      "visibility": "off"
                  }
              ]
          },
          {
              "featureType": "water",
              "elementType": "all",
              "stylers": [
                  {
                      "color": "#46bcec"
                  },
                  {
                      "visibility": "on"
                  }
              ]
          },
          {
              "featureType": "water",
              "elementType": "geometry.fill",
              "stylers": [
                  {
                      "color": "#c8d7d4"
                  }
              ]
          },
          {
              "featureType": "water",
              "elementType": "labels.text.fill",
              "stylers": [
                  {
                      "color": "#070707"
                  }
              ]
          },
          {
              "featureType": "water",
              "elementType": "labels.text.stroke",
              "stylers": [
                  {
                      "color": "#ffffff"
                  }
              ]
          }
        ]
      });

      positions.forEach((pos, index) => {
        const color = index === 0 ? "#131313" : "#6c6c6c";

        const svgIcon = {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="40" height="40" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5" fill="#ffffff"/>
            </svg>
          `)}`,
          scaledSize: new google.maps.Size(32, 32),
          anchor: new google.maps.Point(16, 32)
        };

        new google.maps.Marker({
          position: pos,
          map: map,
          title: pos.title,
          icon: svgIcon
        });
      });
    }

    window.onload = initMap;
