import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/components/ui/sidebar';

export interface NavUserData {
  name: string;
  email: string;
  /** Image URL. Without it the initials are shown. */
  avatar?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

/** The user widget at the bottom of the sidebar: avatar, name and email (avatar only when collapsed). */
export function NavUser({ user }: { user: NavUserData }) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" tooltip={user.name} className="cursor-default">
          <Avatar className="size-8 rounded-lg">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="rounded-lg">{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-start text-sm leading-tight">
            <span className="truncate font-medium">{user.name}</span>
            <bdi dir="ltr" className="text-muted-foreground truncate text-xs">
              {user.email}
            </bdi>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
