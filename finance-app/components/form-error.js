export default function FormError({ errors }) {
  return errors && <p className="text-sm text-red-500 mt-1">{errors}</p>;
}
