import TableOperations from "./../../ui/TableOperations";
import Filter from "../../ui/Filter";
import Sortby from "../../ui/SortBy";

function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter
        filteredField="discount"
        options={[
          { value: "all", label: "All" },
          { value: "with-discount", label: "Discount" },
          { value: "no-discount", label: "No discount" },
        ]}
      />
      <Sortby
        options={[
          { value: "name-asc", label: "Sort by name(A-Z)" },
          { value: "name-desc", label: "Sort by name(Z-A)" },
          {
            value: "regularPrice-asc",
            label: "Sort by price(lowest - highest)",
          },
          {
            value: "regularPrice-desc",
            label: "Sort by price(highest - lowest)",
          },
          {
            value: "maxCapacity-asc",
            label: "Sort by capacity(lowest - highest)",
          },
          {
            value: "maxCapacity-desc",
            label: "Sort by capacity(highest - lowest)",
          },
        ]}
      />
    </TableOperations>
  );
}

export default CabinTableOperations;
