import QRCode from 'react-qr-code';

export default function QRCodeCard({ registrationId }) {
    return (
        <div className="bg-white p-4 rounded-2xl text-center">
            <QRCode value={registrationId} size={140} />
            <p className="text-xs text-gray-500 mt-3 font-mono">{registrationId}</p>
        </div>
    );
}