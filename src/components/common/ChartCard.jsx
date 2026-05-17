export default function ChartCard({ title }) {
    return (
        <div className="bg-[#16161f] border border-white/10 rounded-3xl p-6">
            <h3 className="font-semibold mb-6">{title}</h3>
            <div className="h-64 flex items-center justify-center border border-white/10 rounded-2xl">
                <p className="text-gray-500">Chart Visualization (Recharts can be added here)</p>
            </div>
        </div>
    );
}