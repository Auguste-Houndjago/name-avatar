import AvatarCard from "../components/AvatarCard";
import { AVAILABLE_AVATARS } from "../config/availableAvatars";

export default function Application() {
  return (
    <div className="p-5">
      <div className="text-center">
        <div className="sm:text-3xl sm:text-center text-left text-2xl title-font mb-4 text-black">
          <div className="font-bold">Name Avatar</div>
          <div className="text-sm mt-3 pb-6 font-semibold text-[#317EFB]">
            Create an avatar for your name
          </div>
        </div>
        <div className="m-3">
          <div className="flex flex-wrap space-x-2 -m-4">
            {AVAILABLE_AVATARS.map((avatar) => (
              <AvatarCard
                key={avatar.id}
                href={avatar.href}
                title={avatar.title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
