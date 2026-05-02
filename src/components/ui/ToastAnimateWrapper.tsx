"use client";

type Props = {
  motionKey: string;
  leaving: boolean;
  children: React.ReactNode;
};

/**
 * Toast kartını sağ-üstten “içeri giriyor” / aynı yöne “dışarı çıkıyor” gibi gösterir.
 * `motionKey` değişince giriş animasyonu yeniden oynar.
 */
export function ToastAnimateWrapper({ motionKey, leaving, children }: Props) {
  return (
    <div
      key={motionKey}
      className={leaving ? "toast-wrap-leave" : "toast-wrap-enter"}
    >
      {children}
    </div>
  );
}
