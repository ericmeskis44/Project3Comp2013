import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";
import AuthFormComponent from "./FormComponent";
import useInventory from "../hooks/useInventory";

export default function AdminPage() {
  const {
    products,
    clothesArticle,
    responseMessage,
    handleOnChange,
    handleOnSubmit,
    handleDeleteClothesItem,
    handleEditClothesItem,
  } = useInventory();
  return (
    <div>
      <NavBar />
      <h1>Inventory Management</h1>
      <div className="MainAppBody">
        <ItemsContainer
          products={products}
          mode="admin"
          handleDeleteClothesItem={handleDeleteClothesItem}
          handleEditClothesItem={handleEditClothesItem}
        />
        <AuthFormComponent
          clothesArticle={clothesArticle}
          responseMessage={responseMessage}
          handleOnChange={handleOnChange}
          handleOnSubmit={handleOnSubmit}
        />
      </div>
    </div>
  );
}
