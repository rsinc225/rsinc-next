import Image from "next/image";

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  tags: string[];
  badge?: string;
  spinning?: boolean;
};

type TeamMemberCardProps = {
  member: TeamMember;
  priority?: boolean;
};

export default function TeamMemberCard({ member, priority = false }: TeamMemberCardProps) {
  return (
    <div className="relative text-center p-6 rounded-3xl bg-light-background/80 dark:bg-dark-background/80 border border-light-border dark:border-dark-border shadow-xl">
      <div className="relative w-40 h-40 mx-auto mb-6">
        {member.spinning ? (
          <>
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border-2 border-dashed border-primary/40 animate-[spin_15s_linear_infinite_reverse]" />
          </>
        ) : (
          <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
        )}
        <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-light-background dark:border-dark-background shadow-2xl">
          <Image
            src={member.photo}
            alt={member.name}
            fill
            className="object-cover"
            priority={priority}
          />
        </div>

        {member.badge && (
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-light-surfaceElevated dark:bg-dark-surfaceElevated px-3 py-1.5 rounded-xl shadow-lg border border-light-border dark:border-dark-border flex items-center gap-2 whitespace-nowrap animate-bounce-slow">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold text-light-text dark:text-dark-text">
              {member.badge}
            </span>
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-1">
        {member.name}
      </h3>
      <p className="text-primary text-sm font-medium mb-4">{member.role}</p>

      <div className="flex justify-center flex-wrap gap-2">
        {member.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-lg bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}