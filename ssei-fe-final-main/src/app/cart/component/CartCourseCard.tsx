// components/CartCourseCard.tsx
import Image from "next/image";
import { useCartStore } from "utils/useCartStore";

interface CartCourseCardProps {
  id: number;
  imageSrc: string;
  title: string;
  tag: string;
  totalHours: string;
  totalLectures: string;
}

const CartCourseCard: React.FC<CartCourseCardProps> = ({
  id,
  imageSrc,
  title,
  tag,
  totalHours,
  totalLectures,
}) => {
  const {removeItem} = useCartStore();

  const handleDelete = () => {
    removeItem(id);
  };

  return (
    <div className="w-full border-b py-4">
      <div className="flex gap-4 items-start">
        <div className="relative w-40 h-32 rounded-lg overflow-hidden">
          <Image src={imageSrc} alt={title} fill className="object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-bold">
              ▶
            </button>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-semibold">{title}</h2>
              <span className="inline-block bg-blue-600 text-white text-xs px-5 py-1 rounded-full mt-1 mb-2">
                {tag}
              </span>
              <p className="text-sm text-para-color mb-2 font-bold">
                {totalHours} total hours
              </p>
              <p className="text-sm text-para-color font-bold">
                {totalLectures} lectures
              </p>
            </div>
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800 font-semibold text-sm transition-colors"
              aria-label="Remove from cart"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartCourseCard;
