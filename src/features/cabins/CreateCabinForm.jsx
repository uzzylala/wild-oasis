import Input from "../../ui/Input";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";

import FormRow from "../../ui/FormRow";
import { useCreateCabin, useEditCabin } from "./useCreateCabin";
import Form from "../../ui/Form";

function CreateCabinForm({ cabinToEdit = {}, onClose }) {
  const { id: editId, ...editValue } = cabinToEdit;

  // const editId = cabinToEdit;

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEditSession ? editValue : {},
  });
  const { errors } = formState;
  // console.log(errors);

  //create cabin details
  // const { isPending: isCreating, mutate: mutateCreate } = useMutation({
  //   mutationFn: createEditCabin,
  //   onSuccess: () => {
  //     toast.success("New Cabin Sucessfully Created");
  //     queryClient.invalidateQueries({
  //       queryKey: ["cabins"],
  //     });
  //     reset();
  //   },
  //   onError: (err) => toast.error(err.message && "Failed To Create A Cabin"),
  // });
  const { isCreating, mutateCreate } = useCreateCabin();

  //edit cabin details
  const { isEditing, mutateEdit } = useEditCabin();

  const isLoading = isCreating || isEditing;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];
    // console.log(image);

    //edit a cabin
    if (isEditSession)
      mutateEdit(
        { newCabinData: { ...data, image }, id: editId },
        {
          onSuccess: () => {
            reset();
            onClose?.();
          },
        },
      );

    //create new cabin
    if (!isEditSession)
      mutateCreate(
        { ...data, image: image },
        {
          onSuccess: () => {
            reset();
            onClose?.();
          },
        },
      );
    // mutate({ ...data, image: data.description[0] });
    // console.log(data.description[0]);
  }

  function onError(errors) {
    console.log(errors);
    // console.log(formState.errors);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onClose ? "modal" : "regular"}
    >
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          {...register("name", { required: "This field is required" })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow label="Maximum Capacity" error={errors?.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required",
            min: { value: 1, message: "Capacity should be atleast 1" },
          })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow label="Regular Price" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required",
            min: { value: 100, message: "Price should be atleast $100" },
          })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",
            validate: (value) =>
              (value >= 0 && value <= getValues().regularPrice) ||
              "Discount error",
          })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow label="Description" error={errors?.description?.message}>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description", { required: "This field is required" })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow label="Cabin Photo" error={errors?.image?.message}>
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: isEditSession ? false : "This field is required",
          })}
          disabled={isLoading}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          size="medium"
          type="reset"
          disabled={isLoading}
          onClick={() => onClose?.()}
        >
          Cancel
        </Button>
        <Button variation="primary" size="medium" disabled={isLoading}>
          {isEditSession ? "Edit Cabin" : "Add New Cabin"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
