import { useState } from 'react';

export default function FeedbackForm() {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (rating > 0) {
            setSubmitted(true);
            alert("Thank you for your feedback! 🎉");
        }
    };

    if (submitted) {
        return (
            <div className="bg-[#16161f] border border-white/10 rounded-3xl p-10 text-center">
                <h3 className="text-2xl font-semibold text-emerald-400">Feedback Submitted Successfully!</h3>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-[#16161f] border border-white/10 rounded-3xl p-8 max-w-lg">
            <h2 className="text-2xl font-bold mb-6">Event Feedback</h2>

            <div className="mb-6">
                <p className="mb-3 text-gray-400">How was the event?</p>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className={`text-4xl transition ${star <= rating ? 'text-yellow-400' : 'text-gray-600'}`}
                        >
                            ★
                        </button>
                    ))}
                </div>
            </div>

            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your feedback here..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-5 mb-6"
            />

            <button
                type="submit"
                disabled={rating === 0}
                className="w-full py-4 bg-violet-600 rounded-2xl font-semibold disabled:opacity-50"
            >
                Submit Feedback
            </button>
        </form>
    );
}