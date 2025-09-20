import React, { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const WeatherMap = () => {
  const mapRef = useRef()

  // Fix for default markers in React Leaflet
  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    })
  }, [])

  return (
    <div className="card p-0 overflow-hidden h-80">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-textPrimary">Global Weather Map</h3>
        <p className="text-sm text-textSecondary">Real-time weather conditions worldwide</p>
      </div>
      
      <div className="h-64 relative">
        <MapContainer
          center={[37.7749, -122.4194]}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[37.7749, -122.4194]}>
            <Popup>
              <div className="text-center">
                <strong>San Francisco</strong><br />
                21°C - Partly Cloudy<br />
                Humidity: 65%
              </div>
            </Popup>
          </Marker>
          <Marker position={[37.8044, -122.2712]}>
            <Popup>
              <div className="text-center">
                <strong>Oakland</strong><br />
                23°C - Sunny<br />
                Humidity: 58%
              </div>
            </Popup>
          </Marker>
        </MapContainer>
        
        {/* Weather overlay indicators */}
        <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-xs text-textSecondary">Rain</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-textSecondary">Sunny</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-xs text-textSecondary">Cloudy</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherMap