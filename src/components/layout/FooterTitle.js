/**
 * Column heading with the yellow underline.
 * Used in: Footer
 */
export default function FooterTitle({ children }) {
  return (
    <h2 className="text-2xl font-bold after:mt-1 after:block after:h-1 after:w-10 after:rounded-full after:bg-sun">
      {children}
    </h2>
  );
}
