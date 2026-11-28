
function PageContent() {
  return (
    <>
      <div className="m-[30px] flex flex-col gap-[20px]">
        {Array.from({ length: 5 }, (_, index) => (
          <section
            key={index}
            className="bg-pink-300 rounded-[10px] p-[15px]"
          >
            <h2>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Ratione vel fugiat labore recusandae molestias at natus
              magni soluta, consequuntur nesciunt.
            </h2>
          </section>
        ))}
      </div>

      <div className="flex flex-col gap-5">
        {Array.from({ length: 10 }, (_, index) => (
          <section
            key={index}
            className="bg-white p-8 rounded-lg shadow"
          >
            <h2 className="text-xl font-semibold mb-3">
              Section {index + 1}
            </h2>

            <p className="text-gray-600 leading-7">
              This is sample content for our scroll indicator project.
              Scroll down to see the progress indicator respond.
            </p>
          </section>
        ))}
      </div>
    </>
  );
}

export default PageContent;
