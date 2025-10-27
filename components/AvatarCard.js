import Link from "next/link";

/**
 * Composant réutilisable pour les cartes d'avatar
 * @param {string} href - URL de destination
 * @param {string} title - Titre de l'avatar
 * @param {string} className - Classes CSS supplémentaires (optionnel)
 */
export default function AvatarCard({ href, title, className = "" }) {
  return (
    <Link href={href}>
      <div className={`cursor-pointer p-4 md:w-fit md:mb-0 mb-6 bg-white border-2 rounded-md drop-shadow-md flex flex-col ${className}`}>
        <div className="h-full flex-grow">
          <h1 className="text-center font-medium">{title}</h1>
        </div>
      </div>
    </Link>
  );
}
