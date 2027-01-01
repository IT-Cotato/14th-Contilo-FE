import ButtonDropdown from "./ButtonDropdown";
import ChipPurpose from "./ChipPurpose";

interface DropdownProfileBaseProps {
  userName: string;
  onOpenSettings: () => void;
  onLogout: () => void;
  className?: string;
  id?: string;
}

export type DropdownProfileProps = DropdownProfileBaseProps &
  (
    | {
        isConnected: true;
        instagramId: string;
        onConnectInstagram?: never;
      }
    | {
        isConnected: false;
        instagramId?: never;
        onConnectInstagram: () => void;
      }
  );

const BASE_STYLE =
  "inline-flex w-fit max-w-full flex-col gap-15 rounded-md bg-bg-default px-16 pt-16 pb-12 text-text-primary shadow-lg";

export default function DropdownProfile(props: DropdownProfileProps) {
  const { userName, onOpenSettings, onLogout, className = "", id } = props;

  return (
    <div
      id={id}
      className={[
        BASE_STYLE,
        props.isConnected
          ? "min-w-[min(100%,173px)]"
          : "min-w-[min(100%,128px)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-col items-center gap-8">
        <p className="text-center text-b2 wrap-anywhere">
          <span className="text-b3">{userName}</span>님
        </p>
        {props.isConnected && (
          <div className="flex max-w-full items-center gap-4">
            <ChipPurpose type="default">인스타 연동</ChipPurpose>
            <span className="text-c1 wrap-anywhere text-text-secondary">
              @{props.instagramId.trim().replace(/^@+/, "")}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {!props.isConnected && (
          <ButtonDropdown
            label="인스타 연동"
            onClick={props.onConnectInstagram}
          />
        )}
        <ButtonDropdown label="계정 설정" onClick={onOpenSettings} />
        <ButtonDropdown label="로그아웃" onClick={onLogout} />
      </div>
    </div>
  );
}
