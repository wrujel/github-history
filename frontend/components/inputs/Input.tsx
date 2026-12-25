import SearchButton from "../SearchButton";
import styles from "../../styles/Input.module.css";

interface InputProps {
  id: string;
  label: string;
  placeholder: string;
  loading: boolean;
  user: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
}

const Input: React.FC<InputProps> = ({
  id,
  label,
  placeholder,
  loading,
  user,
  onChange,
  onSubmit,
}) => {
  return (
    <div className="w-full min-w-0">
      <label className={`block uppercase ${styles.label}`} htmlFor={id}>
        {label}
      </label>
      <form
        className={styles.searchContainer}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <input
          className={`
            appearance-none
            block
            min-w-0
            py-2
            pr-2
            pl-4
            leading-tight
            focus:outline-none
            ${styles.inputQuery}
          `}
          id={id}
          type="text"
          placeholder={placeholder}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          value={user}
          onChange={onChange}
        />
        <SearchButton loading={loading} />
      </form>
    </div>
  );
};

export default Input;
