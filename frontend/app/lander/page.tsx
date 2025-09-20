const lander = () => {
    return (
        <div className="h-screen w-screen">
            <div className="mx-70 mt-8">
                <nav className="flex justify-between">
                    <div className="">
                        {}
                    </div>
                    <div className="flex gap-8">
                        <div>About</div>
                        <div>Research</div>
                        <div>Documentation</div>
                    </div>
                </nav>

                <section className="text-center">
                    <div className="flex justify-between">
                        <div className="items-start">
                            LOREM+LOREM
                        </div>
                        <div className="items-end">
                            RESEARCH AND PRODUCT COMPANY
                        </div>
                    </div>
                    <div>
                        <div className="text-3xl">
                            The reasoning infrastructure for your next strategic breakthrough.
                        </div>
                        <div className="text-lg">
                            Lorem is a product which can be used in many things
                        </div>
                    </div>
                    <div className="bg-">
                        <button className="border">
                            Explore Research
                        </button>
                        <button className="border">
                            Explore Product
                        </button>
                    </div>
                </section>
            </div>
            
        </div>
    )
}


export default lander;