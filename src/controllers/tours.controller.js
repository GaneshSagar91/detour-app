import { HTTP_STATUS } from '../utils/constants.js';

const tours = [
  {
    name: 'Tirupati Darshanam',
    price: 5000,
    destination: 'Tirupati',
    id: 1,
  },
  {
    name: 'Goa Beach',
    price: 20000,
    destination: 'Goa',
    id: 2,
  },
  {
    name: 'Kerala Vacation',
    price: 30000,
    destination: 'Kerala, Munnar',
    id: 3,
  },
];

export function validateId(req, res, next) {
  req.params.id = Number(req.params.id);

  if (isNaN(req.params.id))
    return res.status(HTTP_STATUS.NOT_FOUND).json({
      success: false,
      message: 'Tour not found',
    });

  next();
}

export function checkForTour(req, res, next) {
  const index = tours.findIndex((t) => t.id === req.params.id);

  if (index === -1)
    return res.status(HTTP_STATUS.NOT_FOUND).json({
      success: false,
      message: 'Tour not found',
    });

  req.tour = { index, data: tours[index] };
  next();
}

export function getAllTours(req, res) {
  res.status(HTTP_STATUS.OK).json({
    success: true,
    data: {
      tours,
    },
  });
}

export function getTour(req, res) {
  res.status(HTTP_STATUS.OK).json({
    success: true,
    data: { tour: req.tour.data },
  });
}

export function createTour(req, res) {
  const { name, price, destination } = req.body;

  if (!name || !price || !destination)
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'name or price or destination is missing',
    });

  const newId = tours.length === 0 ? 1 : tours[tours.length - 1].id + 1;
  const newTour = { ...req.body, id: newId };
  tours.push(newTour);

  res.status(HTTP_STATUS.RESOURCE_CREATED).json({
    success: true,
    data: {
      tour: newTour,
    },
  });
}

export function deleteTour(req, res) {
  tours.splice(req.tour.index, 1);
  res.status(HTTP_STATUS.NO_CONTENT).json({});
}

export function updateTour(req, res) {
  const { name, price, destination } = req.body || {};

  const index = req.tour.index;
  const tourToUpdate = req.tour.data;

  tours[index] = {
    ...tourToUpdate,
    name: name || tourToUpdate.name,
    price: price || tourToUpdate.price,
    destination: destination || tourToUpdate.destination,
  };

  res.status(HTTP_STATUS.OK).json({
    success: true,
    data: { tour: tours[index] },
  });
}
