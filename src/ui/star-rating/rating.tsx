'use client';

import { StarIcon } from "../icon";
import { useCallback, useState } from "react";
interface StarRatingProps {
    maxStars?: number; // Número máximo de estrelas (padrão: 5)
    onRatingChange?: (rating: number) => void; // Callback para quando a avaliação mudar
}
export default function Rating({ maxStars = 5, onRatingChange }: StarRatingProps) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const handleClick = useCallback(
        (value: number) => {
            const newRating = value === rating ? 0 : value;
            setRating(newRating);
            onRatingChange?.(value);
        },
        [onRatingChange, rating]
    )
    return (
        <div className="flex flex-row gap-1">
            {[...Array(maxStars)].map((_, index) => {
                const currentRating = index + 1
                const isFilled = currentRating <= (hover || rating);
                return (
                    <button key={currentRating}
                        type="button"
                        onClick={() => handleClick(currentRating)}
                        onMouseEnter={() => setHover(currentRating)}
                        onMouseLeave={() => setHover(0)}
                        className="focus:outline-none">
                        <StarIcon
                            className={`${isFilled ? "text-yellow-400" : ""}`}
                            fill={isFilled ? "currentColor" : "none"}
                        />
                    </button>
                )
            })}
        </div>
    )
}

