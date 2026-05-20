import StatCard from "@/components/StatCard";
import PopulationLineChart from "@/components/PopulationLineChart";
import AreaBarChart from "@/components/AreaBarChart";
import DistributionPieChart from "@/components/DistributionPieChart";
import {
  populationByGender,
  populationByArea,
  populationByArea2014,
  households,
  householdsByArea,
  householdsByArea2014,
  housing,
  housingByArea,
  housingByArea2014,
  genderProportion,
} from "@/data/tunisiaData";

export default function Home() {
  const totalPopulation2014 = 10982754;
  const totalHouseholds2014 = 2712976;
  const totalHousing2014 = 3289903;
  const populationGrowth = ((totalPopulation2014 - 4533300) / 4533300) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img
                src="/WhatsApp Image 2026-05-20 at 5.31.51 PM.jpeg"
                alt="ESAT University Logo"
                className="h-24 w-auto object-contain"
              />
            </div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-700/50 backdrop-blur-sm mb-6">
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path
                  fillRule="evenodd"
                  d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">
                Données Officielles INS
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-4">
              Population, Ménages et Logements
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
              Analyse démographique de la Tunisie — Recensements 1966 à 2014
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                <span className="font-semibold">6</span> Recensements
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                <span className="font-semibold">48</span> Ans de données
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                <span className="font-semibold">24</span> Gouvernorats
              </span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-50 to-transparent"></div>
      </header>

      {/* Key Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
            label="Population Totale"
            value="10,98 M"
            description="Recensement 2014"
            color="bg-blue-100"
          />
          <StatCard
            icon={
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            }
            label="Ménages"
            value="2,71 M"
            description="Recensement 2014"
            color="bg-green-100"
          />
          <StatCard
            icon={
              <svg
                className="w-8 h-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            }
            label="Logements"
            value="3,29 M"
            description="Recensement 2014"
            color="bg-purple-100"
          />
          <StatCard
            icon={
              <svg
                className="w-8 h-8 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
            label="Croissance"
            value={`+${populationGrowth.toFixed(1)}%`}
            description="1966 → 2014"
            color="bg-orange-100"
          />
        </div>
      </section>

      {/* Charts Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Analyse Démographique
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Évolution de la population tunisienne, répartition par genre, milieu
            de résidence, ménages et logements selon les recensements officiels.
          </p>
        </div>

        {/* Population by Gender */}
        <div className="mb-12">
          <PopulationLineChart
            data={populationByGender}
            lines={[
              {
                key: "masculin",
                color: "#3b82f6",
                name: "Masculin",
              },
              {
                key: "feminin",
                color: "#ec4899",
                name: "Féminin",
              },
            ]}
            title="Évolution de la Population par Genre (1966-2014)"
            yLabel="Population"
          />
        </div>

        {/* Gender Proportion */}
        <div className="mb-12">
          <PopulationLineChart
            data={genderProportion}
            lines={[
              {
                key: "masculin",
                color: "#3b82f6",
                name: "Masculin (%)",
              },
              {
                key: "feminin",
                color: "#ec4899",
                name: "Féminin (%)",
              },
            ]}
            title="Proportion de la Population par Genre (%)"
            yLabel="Pourcentage"
          />
        </div>

        {/* Urban vs Rural Population */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <AreaBarChart
            data={populationByArea}
            bars={[
              {
                key: "communal",
                color: "#10b981",
                name: "Milieu communal",
              },
              {
                key: "nonCommunal",
                color: "#f59e0b",
                name: "Milieu non communal",
              },
            ]}
            title="Population par Milieu de Résidence"
            yLabel="Population"
          />
          <DistributionPieChart
            data={populationByArea2014}
            colors={["#10b981", "#f59e0b"]}
            title="Répartition de la Population en 2014"
            dataKey="population"
          />
        </div>

        {/* Households Evolution */}
        <div className="mb-12">
          <PopulationLineChart
            data={households}
            lines={[
              {
                key: "count",
                color: "#8b5cf6",
                name: "Nombre de ménages",
              },
            ]}
            title="Évolution du Nombre de Ménages (1966-2014)"
            yLabel="Ménages"
          />
        </div>

        {/* Households by Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <AreaBarChart
            data={householdsByArea}
            bars={[
              {
                key: "communal",
                color: "#10b981",
                name: "Milieu communal",
              },
              {
                key: "nonCommunal",
                color: "#f59e0b",
                name: "Milieu non communal",
              },
            ]}
            title="Ménages par Milieu de Résidence"
            yLabel="Ménages"
          />
          <DistributionPieChart
            data={householdsByArea2014}
            colors={["#10b981", "#f59e0b"]}
            title="Répartition des Ménages en 2014"
            dataKey="count"
          />
        </div>

        {/* Housing Evolution */}
        <div className="mb-12">
          <PopulationLineChart
            data={housing}
            lines={[
              {
                key: "count",
                color: "#ef4444",
                name: "Nombre de logements",
              },
            ]}
            title="Évolution du Nombre de Logements (1966-2014)"
            yLabel="Logements"
          />
        </div>

        {/* Housing by Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <AreaBarChart
            data={housingByArea}
            bars={[
              {
                key: "communal",
                color: "#10b981",
                name: "Milieu communal",
              },
              {
                key: "nonCommunal",
                color: "#f59e0b",
                name: "Milieu non communal",
              },
            ]}
            title="Logements par Milieu de Résidence"
            yLabel="Logements"
          />
          <DistributionPieChart
            data={housingByArea2014}
            colors={["#10b981", "#f59e0b"]}
            title="Répartition des Logements en 2014"
            dataKey="count"
          />
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            À propos des données
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                Source des données
              </h4>
              <p className="text-gray-600">
                Les données présentées proviennent de l&apos;Institut National de
                la Statistique (INS) Tunisie et sont issues des recensements
                officiels de la population, des ménages et des logements.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                Période couverte
              </h4>
              <p className="text-gray-600">
                Ce tableau de bord couvre les recensements de 1966, 1975, 1984,
                1994, 2004 et 2014, offrant une perspective de près de 50 ans
                sur l&apos;évolution démographique de la Tunisie.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4">
                Portail de Données Tunisie
              </h4>
              <p className="text-gray-400">
                Visualisation interactive des données démographiques tunisiennes
                issues des recensements officiels de l&apos;INS.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Liens Utiles</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="http://dataportal.ins.tn"
                    className="hover:text-white transition-colors"
                  >
                    Portail INS
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ins.tn"
                    className="hover:text-white transition-colors"
                  >
                    Site officiel INS
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Crédits</h4>
              <p className="text-gray-400">
                Données: Institut National de la Statistique (INS)
              </p>
              <p className="text-gray-400 mt-2">
                Conception et développement:{" "}
                <span className="text-blue-400 font-semibold">
                  Ayoub Jarboui
                </span>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500">
              Designed by{" "}
              <span className="text-blue-400 font-semibold">
                Ayoub Jarboui
              </span>{" "}
              &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
