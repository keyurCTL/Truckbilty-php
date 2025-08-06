import { useEffect } from "react";

interface UseTitleProps {
    title: string
}
const useTitle = (props: UseTitleProps) => {
    const { title } = props
    useEffect(() => {
        title && (document.title = title);
    }, [title]);
}

export default useTitle