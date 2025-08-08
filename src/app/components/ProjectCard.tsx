    export const ProjectCard = ({ title, image, description }: { title: string; image: string; description: string }) => (
    <div className="bg-zinc-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-zinc-400 text-sm mt-2">{description}</p>
        </div>
    </div>
    );
