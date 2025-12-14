import toast from "react-hot-toast";

export function useGetNotify() {
  const notify = (statuss, msg) => {
    console.log(statuss, msg, "----");
    if (statuss == "ok") {
      toast.success(msg || "Nomalum xatolik");
    } else if (statuss == "err") {
      toast.error(msg || "Nomalum xatolik");
    }
  };

  return notify;
}
