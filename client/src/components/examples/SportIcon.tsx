import SportIcon from '../SportIcon';

export default function SportIconExample() {
  return (
    <div className="flex gap-4 p-4">
      <SportIcon sport="basketball" showLabel />
      <SportIcon sport="football" showLabel />
      <SportIcon sport="soccer" showLabel />
      <SportIcon sport="hockey" showLabel />
    </div>
  );
}
