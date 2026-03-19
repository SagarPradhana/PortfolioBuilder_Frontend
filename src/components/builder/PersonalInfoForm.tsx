import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { PersonalInfo } from "../../types/resume";
import { Input, Textarea } from "../ui/Input";

interface PersonalInfoFormProps {
  value: PersonalInfo;
  onChange: (value: PersonalInfo) => void;
}

export const PersonalInfoForm = ({ value, onChange }: PersonalInfoFormProps) => {
  const { register, watch, reset } = useForm<PersonalInfo>({
    defaultValues: value
  });

  useEffect(() => {
    reset(value);
  }, [reset, value]);

  useEffect(() => {
    const subscription = watch((next) => onChange(next as PersonalInfo));
    return () => subscription.unsubscribe();
  }, [onChange, watch]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input placeholder="Full name" {...register("fullName")} />
      <Input placeholder="Role" {...register("role")} />
      <Input placeholder="Email" {...register("email")} />
      <Input placeholder="Phone" {...register("phone")} />
      <Input placeholder="Location" {...register("location")} />
      <Input placeholder="Website" {...register("website")} />
      <Input placeholder="LinkedIn" {...register("linkedin")} />
      <Input placeholder="GitHub" {...register("github")} />
      <div className="md:col-span-2">
        <Textarea placeholder="Professional summary" {...register("summary")} />
      </div>
    </div>
  );
};

