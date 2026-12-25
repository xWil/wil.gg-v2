import StackList from "./StackList.tsx";

function StackGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StackList title="Languages" items={["Java", "JS/TS", "HTML & CSS"]}/>
            <StackList title="Frameworks" items={["Spring", "React", "JUnit"]}/>
            <StackList title="Database" items={["MySQL", "PostgreSQL", "DuckDB"]}/>
            <StackList title="Other" items={["Tailwind", "Git", "JavaFX"]}/>
        </div>
    )
}

export default StackGrid;
