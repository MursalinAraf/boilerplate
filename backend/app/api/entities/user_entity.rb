module Entities
class UserEntity < Grape::Entity
expose :id, :email, :created_at, :updated_at
end
end