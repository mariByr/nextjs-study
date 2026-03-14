import Link from "next/link";

interface Props {
    totalPages: number;
    currentPage: number;
}

export const Pagination = ({totalPages, currentPage}: Props) => {

    return (
        <div>

            {Array.from({length: totalPages}).map((_, index) => {

                const page = index + 1;

                return (// посилання змінюємо пейдж в юрл
                    <Link key={page} href={`?page=${page}`}>
                        <button
                            style={{
                                margin: "5px",
                                fontWeight: page === currentPage ? "bold" : "normal"
                            }}
                        >
                            {page}
                        </button>
                    </Link>
                );
            })}

        </div>
    );
};
