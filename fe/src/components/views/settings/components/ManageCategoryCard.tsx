import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash } from "lucide-react";
import type { SelectedCategory } from "../useSettings";
import { useState, type Dispatch, type SetStateAction } from "react";
import AddCategoryDialog from "@/components/shared/AddCategoryDialog";

interface CategoryWithCount {
  count: number;
  dotClass: string;
  activeClass: string;
  id: number;
  name: string;
  type: string;
  createdAt: string;
}

interface PropTypes {
  categoryWithCount: CategoryWithCount[] | undefined;
  setOpenUpdateCategoryDialog: Dispatch<SetStateAction<boolean>>;
  setIsOpenDeleteCategoryDialog: Dispatch<SetStateAction<boolean>>;
  setSelectedCategory: Dispatch<SetStateAction<SelectedCategory | null>>;
}

const ManageCategoryCard = ({
  categoryWithCount,
  setOpenUpdateCategoryDialog,
  setIsOpenDeleteCategoryDialog,
  setSelectedCategory,
}: PropTypes) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <>
      <AddCategoryDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />

      <Card className="flex h-fit flex-1 flex-col gap-2.5 rounded-[24px] p-5.5 lg:col-span-5">
        <CardHeader className="flex items-center justify-between p-0">
          <CardTitle>Kategori</CardTitle>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="bg-card-secondary cursor-pointer rounded-full px-4.5 py-3 text-sm font-normal"
          >
            + Tambah
          </button>
        </CardHeader>
        <CardContent className="divide-y divide-white/10 p-0">
          {categoryWithCount?.length === 0 && (
            <p className="text-muted">Belum ada kategori tersimpan</p>
          )}
          {categoryWithCount?.map((category) => (
            <div
              className="flex items-center justify-between"
              key={category.id}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-3.5 w-3.5 rounded-full ${category.dotClass}`}
                ></div>
                <div>
                  <p className="text-[15px] font-medium">{category.name}</p>
                  <p className="text-muted text-[13px] font-normal">
                    {category.count > 0
                      ? `${category.count} transaksi`
                      : "Belum dipakai"}
                  </p>
                </div>
              </div>
              <div className="flex gap-3 py-2.5">
                <button
                  className="bg-card-secondary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                  onClick={() => {
                    setSelectedCategory(category);
                    setOpenUpdateCategoryDialog(true);
                  }}
                >
                  <Pencil size={18} />
                </button>
                <button
                  className="bg-card-secondary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                  onClick={() => {
                    setIsOpenDeleteCategoryDialog(true);
                    setSelectedCategory({
                      id: category.id,
                      name: category.name,
                    });
                  }}
                >
                  <Trash size={18} className="text-accent-coral" />
                </button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
};

export default ManageCategoryCard;
