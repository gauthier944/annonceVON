// === AnnonceVO - Projet complet prêt à déployer sur Vercel ===

// 1️⃣ package.json
{
  "name": "annoncevo",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "vite": "^4.0.0",
    "tailwindcss": "^3.3.2",
    "postcss": "^8.4.24",
    "autoprefixer": "^10.4.14"
  }
}


// 2️⃣ vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()] })


// 3️⃣ tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
}


// 4️⃣ postcss.config.js
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} }
}


// 5️⃣ vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}


// 6️⃣ index.html
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AnnonceVO</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>


// 7️⃣ src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)


// 8️⃣ src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;


// 9️⃣ src/App.jsx
import React, { useState, useMemo } from 'react'
import Nav from './components/Nav.jsx'
import ListingCard from './components/ListingCard.jsx'
import ListingDetail from './components/ListingDetail.jsx'
import CreateListingForm from './components/CreateListingForm.jsx'

const seedListings = [
  { id: 1, title: "Peugeot 208 2018 - 75k km", price: 8900, year: 2018, km: 75000, fuel: 'Diesel', city: 'Lyon', images: [], description: 'Très bon état, première main.' },
  { id: 2, title: "Renault Clio 2015 - faible kilométrage", price: 6200, year: 2015, km: 56000, fuel: 'Essence', city: 'Paris', images: [], description: 'Contrôle ok, pneus récents.' },
  { id: 3, title: "BMW Série 1 2014 - Diesel", price: 10500, year: 2014, km: 120000, fuel: 'Diesel', city: 'Marseille', images: [], description: 'Bonne mécanique, historique dispo.' }
]

export default function App(){
  const [listings, setListings] = useState(seedListings)
  const [filter, setFilter] = useState({ q: '', city: '', fuel: '' })
  const [selected, setSelected] = useState(null)
  const [creating, setCreating] = useState(false)

  const results = useMemo(()=>{
    return listings.filter(l => {
      const q = filter.q.toLowerCase()
      if (q && !(`${l.title} ${l.description} ${l.city}`.toLowerCase().includes(q))) return false
      if (filter.city && l.city !== filter.city) return false
      if (filter.fuel && l.fuel !== filter.fuel) return false
      return true
    })
  }, [listings, filter])

  function openDetail(item){ setSelected(item) }
  function closeDetail(){ setSelected(null) }
  function submitListing(obj){ setListings(s=>[obj, ...s]); setCreating(false) }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav onOpenCreate={()=>setCreating(true)} />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <aside className="md:col-span-1">
            <div className="p-4 bg-white border rounded-md">
              <h4 className="font-semibold mb-2">Filtres</h4>
              <input placeholder="Ville" onChange={e=>setFilter(f=>({...f, city: e.target.value}))} className="w-full p-2 border rounded-md mb-2" />
              <select onChange={e=>setFilter(f=>({...f, fuel: e.target.value}))} className="w-full p-2 border rounded-md mb-2">
                <option value="">Tous carburants</option>
                <option value="Essence">Essence</option>
                <option value="Diesel">Diesel</option>
              </select>
              <input placeholder="Recherche libre" onChange={e=>setFilter(f=>({...f, q: e.target.value}))} className="w-full p-2 border rounded-md" />
            </div>
          </aside>
          <section className="md:col-span-3">
            <div className="mb-4 flex justify-between items-center">
              <div className="text-sm text-gray-600">{results.length} annonces</div>
              <div className="text-sm">Trier : <select className="border p-1 rounded-md"><option>Plus récent</option><option>Prix croissant</option></select></div>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {results.map(l=> <ListingCard key={l.id} l={l} onOpen={openDetail} />)}
            </div>
          </section>
        </div>
      </main>
      {selected && <ListingDetail item={selected} onClose={closeDetail} />}
      {creating && <CreateListingForm onSubmit={submitListing} onClose={()=>setCreating(false)} />}
      <footer className="py-6 text-center text-xs text-gray-500">Prototype — ne pas utiliser d'assets ou logos protégés. Respecter RGPD / lois locales.</footer>
    </div>
  )
}
