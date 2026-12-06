"use client";

import { useState, useEffect } from "react";

export default function ContentsCounter({ initialTotal }) {
  const [total, setTotal] = useState(initialTotal);

  useEffect(() => {
    if (total === null) {
      let isMounted = true;

      fetch(
        "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      )
        .then((res) => {
          const count = res.headers.get("x-pagination-total-rows");
          if (count && isMounted) {
            setTotal(Number(count));
          }
        })
        .catch((error) => {
          console.error("Erro ao buscar total de conteúdos no cliente:", error);
        });

      return () => {
        isMounted = false;
      };
    }
  }, [total]);

  return (
    <span className="counter-number">
      {total !== null ? total.toLocaleString("pt-BR") : "Carregando..."}
    </span>
  );
}
